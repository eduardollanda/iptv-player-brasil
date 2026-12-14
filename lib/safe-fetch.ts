import dns from "node:dns/promises";
import net from "node:net";

const BLOCKED_HOSTNAMES = new Set([
  "localhost",
  "metadata.google.internal",
  "metadata.google",
]);

function ipv4ToInt(ip: string): number {
  return ip.split(".").reduce((acc, part) => (acc << 8) + Number(part), 0) >>> 0;
}

function isPrivateOrLocalIp(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const value = ipv4ToInt(ip);
    const ranges: Array<[number, number]> = [
      [ipv4ToInt("0.0.0.0"), ipv4ToInt("0.255.255.255")],
      [ipv4ToInt("10.0.0.0"), ipv4ToInt("10.255.255.255")],
      [ipv4ToInt("100.64.0.0"), ipv4ToInt("100.127.255.255")],
      [ipv4ToInt("127.0.0.0"), ipv4ToInt("127.255.255.255")],
      [ipv4ToInt("169.254.0.0"), ipv4ToInt("169.254.255.255")],
      [ipv4ToInt("172.16.0.0"), ipv4ToInt("172.31.255.255")],
      [ipv4ToInt("192.0.0.0"), ipv4ToInt("192.0.0.255")],
      [ipv4ToInt("192.168.0.0"), ipv4ToInt("192.168.255.255")],
      [ipv4ToInt("198.18.0.0"), ipv4ToInt("198.19.255.255")],
      [ipv4ToInt("224.0.0.0"), ipv4ToInt("255.255.255.255")],
    ];
    return ranges.some(([start, end]) => value >= start && value <= end);
  }

  if (net.isIPv6(ip)) {
    const normalized = ip.toLowerCase();
    if (
      normalized === "::" ||
      normalized === "::1" ||
      normalized.startsWith("fc") ||
      normalized.startsWith("fd") ||
      normalized.startsWith("fe80:") ||
      normalized.startsWith("ff")
    ) {
      return true;
    }

    const mapped = normalized.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
    if (mapped) {
      return isPrivateOrLocalIp(mapped[1]);
    }

    // IPv6 público (ex.: GitHub Pages 2606:50c0:...)
    return false;
  }

  // Formato desconhecido: bloquear por padrão
  return true;
}

export async function assertPublicHttpUrl(raw: string): Promise<URL> {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new Error("URL inválida");
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("Protocolo não permitido");
  }

  if (url.username || url.password) {
    throw new Error("Credenciais na URL não são permitidas");
  }

  const hostname = url.hostname.replace(/^\[|\]$/g, "").toLowerCase();
  if (!hostname || BLOCKED_HOSTNAMES.has(hostname) || hostname.endsWith(".local")) {
    throw new Error("Host não permitido");
  }

  if (net.isIP(hostname)) {
    if (isPrivateOrLocalIp(hostname)) {
      throw new Error("Endereço interno bloqueado");
    }
    return url;
  }

  const records = await dns.lookup(hostname, { all: true, verbatim: true });
  if (!records.length) {
    throw new Error("Host sem resolução DNS");
  }

  for (const record of records) {
    if (isPrivateOrLocalIp(record.address)) {
      throw new Error("Host resolve para endereço interno");
    }
  }

  return url;
}

export async function fetchPublicUrl(
  raw: string,
  init: RequestInit & { maxBytes?: number } = {}
): Promise<Response> {
  const url = await assertPublicHttpUrl(raw);
  const maxBytes = init.maxBytes ?? 8 * 1024 * 1024;
  const { maxBytes: _ignored, ...requestInit } = init;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(url.toString(), {
      ...requestInit,
      // Preserva redirect explícito do caller (ex.: "manual" no proxy);
      // default seguro bloqueia redirects automáticos.
      redirect: requestInit.redirect ?? "error",
      signal: controller.signal,
      cache: "no-store",
    });

    const lengthHeader = response.headers.get("content-length");
    if (lengthHeader && Number(lengthHeader) > maxBytes) {
      throw new Error("Resposta grande demais");
    }

    return response;
  } finally {
    clearTimeout(timeout);
  }
}

export async function readLimitedBytes(response: Response, maxBytes: number): Promise<Uint8Array> {
  const reader = response.body?.getReader();
  if (!reader) return new Uint8Array();

  const chunks: Uint8Array[] = [];
  let total = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (!value) continue;
    total += value.byteLength;
    if (total > maxBytes) {
      reader.cancel().catch(() => undefined);
      throw new Error("Resposta grande demais");
    }
    chunks.push(value);
  }

  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return merged;
}

export async function readLimitedText(response: Response, maxBytes: number): Promise<string> {
  const bytes = await readLimitedBytes(response, maxBytes);
  return new TextDecoder().decode(bytes);
}
