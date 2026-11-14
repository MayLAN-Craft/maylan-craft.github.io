import net from "node:net";

export type ServerStatus = {
  online: boolean;
  players: { online: number; max: number } | null;
  version: string | null;
  checkedAt: number;
};

function writeVarInt(value: number): Buffer {
  const bytes: number[] = [];
  let v = value >>> 0;
  do {
    let byte = v & 0x7f;
    v >>>= 7;
    if (v !== 0) byte |= 0x80;
    bytes.push(byte);
  } while (v !== 0);
  return Buffer.from(bytes);
}

/** Returns [value, bytesRead] or null if the buffer doesn't hold a full VarInt yet. */
function readVarInt(buf: Buffer, offset: number): [number, number] | null {
  let value = 0;
  let size = 0;
  while (true) {
    if (offset + size >= buf.length) return null;
    const byte = buf[offset + size];
    value |= (byte & 0x7f) << (7 * size);
    size++;
    if ((byte & 0x80) === 0) break;
    if (size > 5) throw new Error("VarInt is too big");
  }
  return [value, size];
}

function packet(id: number, ...parts: Buffer[]): Buffer {
  const body = Buffer.concat([writeVarInt(id), ...parts]);
  return Buffer.concat([writeVarInt(body.length), body]);
}

function parseStatus(buf: Buffer): unknown | null {
  const length = readVarInt(buf, 0);
  if (!length) return null;
  const [packetLength, lengthSize] = length;
  if (buf.length < lengthSize + packetLength) return null;

  let offset = lengthSize;
  const id = readVarInt(buf, offset);
  if (!id) return null;
  offset += id[1];
  const strLength = readVarInt(buf, offset);
  if (!strLength) return null;
  offset += strLength[1];

  return JSON.parse(buf.subarray(offset, offset + strLength[0]).toString("utf8"));
}

/**
 * Minecraft Java Edition Server List Ping.
 * Never throws: an unreachable server resolves to `online: false`.
 */
export function pingServer(
  host: string,
  port: number,
  timeoutMs = 4000,
): Promise<ServerStatus> {
  return new Promise((resolve) => {
    const socket = net.createConnection({ host, port });
    let received = Buffer.alloc(0);
    let settled = false;

    const finish = (status: Omit<ServerStatus, "checkedAt">) => {
      if (settled) return;
      settled = true;
      socket.destroy();
      resolve({ ...status, checkedAt: Date.now() });
    };
    const offline = () => finish({ online: false, players: null, version: null });

    socket.setTimeout(timeoutMs, offline);
    socket.on("error", offline);
    socket.on("close", offline);

    socket.on("connect", () => {
      const hostBuf = Buffer.from(host, "utf8");
      const portBuf = Buffer.alloc(2);
      portBuf.writeUInt16BE(port);
      const handshake = packet(
        0x00,
        writeVarInt(-1), // protocol version: -1 = "just asking for status"
        writeVarInt(hostBuf.length),
        hostBuf,
        portBuf,
        writeVarInt(1), // next state: status
      );
      socket.write(Buffer.concat([handshake, packet(0x00)]));
    });

    socket.on("data", (chunk) => {
      received = Buffer.concat([received, chunk]);
      try {
        const json = parseStatus(received) as {
          players?: { online?: unknown; max?: unknown };
          version?: { name?: unknown };
        } | null;
        if (!json) return; // wait for more data
        const online = Number(json.players?.online);
        const max = Number(json.players?.max);
        finish({
          online: true,
          players:
            Number.isFinite(online) && Number.isFinite(max) ? { online, max } : null,
          version: typeof json.version?.name === "string" ? json.version.name : null,
        });
      } catch {
        offline();
      }
    });
  });
}
