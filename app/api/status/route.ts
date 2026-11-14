import { connection } from "next/server";
import { pingServer, type ServerStatus } from "@/lib/mcping";

const HOST = process.env.MC_HOST || "135.181.126.138";
const PORT = Number(process.env.MC_PORT) || 25854;
const TTL_MS = 15_000;

// Per-instance memo so a burst of visitors doesn't turn into a burst of pings.
let cached: ServerStatus | null = null;
let pending: Promise<ServerStatus> | null = null;

async function getStatus(): Promise<ServerStatus> {
  if (cached && Date.now() - cached.checkedAt < TTL_MS) return cached;
  pending ??= pingServer(HOST, PORT).finally(() => {
    pending = null;
  });
  cached = await pending;
  return cached;
}

export async function GET() {
  await connection(); // always run at request time, never prerender
  const status = await getStatus();
  return Response.json(status, {
    headers: {
      // Let Vercel's CDN absorb most of the traffic.
      "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60",
    },
  });
}
