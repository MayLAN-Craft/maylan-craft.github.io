export type ServerStatus = {
  online: boolean;
  players: { online: number; max: number } | null;
  version: string | null;
};

// A static site has no backend and a browser can't speak the Minecraft protocol,
// so the ping is delegated to public status APIs (both allow cross-origin requests).
const ADDRESS = process.env.NEXT_PUBLIC_MC_ADDRESS || "135.181.126.138:25854";

const OFFLINE: ServerStatus = { online: false, players: null, version: null };

type Source = {
  url: string;
  parse: (json: Record<string, unknown>) => ServerStatus;
};

function toStatus(online: unknown, players: unknown, version: unknown): ServerStatus {
  if (online !== true) return OFFLINE;
  const p = players as { online?: unknown; max?: unknown } | undefined;
  const current = Number(p?.online);
  const max = Number(p?.max);
  return {
    online: true,
    players: Number.isFinite(current) && Number.isFinite(max) ? { online: current, max } : null,
    version: typeof version === "string" ? version : null,
  };
}

const sources: Source[] = [
  {
    // refreshed every minute
    url: `https://api.mcstatus.io/v2/status/java/${ADDRESS}`,
    parse: (j) =>
      toStatus(j.online, j.players, (j.version as { name_clean?: unknown } | undefined)?.name_clean),
  },
  {
    // fallback, refreshed every five minutes
    url: `https://api.mcsrvstat.us/3/${ADDRESS}`,
    parse: (j) => toStatus(j.online, j.players, j.version),
  },
];

/** Never throws: if every source fails, the server is reported as offline. */
export async function fetchStatus(): Promise<ServerStatus> {
  for (const source of sources) {
    try {
      const res = await fetch(source.url, { signal: AbortSignal.timeout(8000) });
      if (!res.ok) continue;
      return source.parse(await res.json());
    } catch {
      // try the next source
    }
  }
  return OFFLINE;
}
