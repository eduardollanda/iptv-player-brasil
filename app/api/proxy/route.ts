import { NextRequest, NextResponse } from "next/server";
import { assertPublicHttpUrl, fetchPublicUrl, readLimitedBytes } from "@/lib/safe-fetch";
import { rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_PLAYLIST_BYTES = 2 * 1024 * 1024;
const MAX_SEGMENT_BYTES = 12 * 1024 * 1024;
const MAX_REDIRECTS = 5;

const MEDIA_PATH_RE =
  /\.(key|ts|m4s|mp4|m4a|aac|mp3|vtt|webvtt|jpg|jpeg|png|webp|gif|woff2?)(?:$|\?)/i;
const PLAYLIST_PATH_RE = /\.m3u8?(?:$|\?)/i;

function buildProxyUrl(absolute: string, proxyBase: string, referrer?: string): string {
  const params = new URLSearchParams({ url: absolute });
  if (referrer) params.set("referrer", referrer);
  return `${proxyBase}?${params.toString()}`;
}

function rewritePlaylistUrls(
  body: string,
  playlistUrl: string,
  proxyBase: string,
  referrer?: string
): string {
  return body
    .split(/\r?\n/)
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return line;

      // Reescreve URI="..." / URI='...' em tags (#EXT-X-KEY, #EXT-X-MAP, #EXT-X-MEDIA, …)
      if (trimmed.startsWith("#")) {
        return line.replace(/\bURI=(["'])([^"']+)\1/gi, (full, quote: string, uri: string) => {
          try {
            const absolute = new URL(uri, playlistUrl).toString();
            return `URI=${quote}${buildProxyUrl(absolute, proxyBase, referrer)}${quote}`;
          } catch {
            return full;
          }
        });
      }

      try {
        const absolute = new URL(trimmed, playlistUrl).toString();
        return buildProxyUrl(absolute, proxyBase, referrer);
      } catch {
        return line;
      }
    })
    .join("\n");
}

function pathOf(url: string): string {
  try {
    return new URL(url).pathname;
  } catch {
    return url;
  }
}

function isLikelyPlaylist(finalUrl: string, contentType: string, head: Uint8Array): boolean {
  const path = pathOf(finalUrl);
  if (MEDIA_PATH_RE.test(path)) return false;
  if (PLAYLIST_PATH_RE.test(path)) return true;

  const textHead = new TextDecoder().decode(head.slice(0, 64)).trimStart();
  if (textHead.startsWith("#EXTM3U") || textHead.startsWith("#EXTINF")) return true;

  // Só confia no content-type se o corpo também parecer texto de playlist
  if (
    (contentType.includes("mpegurl") || contentType.includes("m3u8") || contentType.includes("m3u")) &&
    textHead.startsWith("#")
  ) {
    return true;
  }

  return false;
}

async function fetchWithSafeRedirects(
  startUrl: string,
  headers: HeadersInit
): Promise<{ response: Response; finalUrl: string }> {
  let current = startUrl;

  for (let i = 0; i <= MAX_REDIRECTS; i += 1) {
    await assertPublicHttpUrl(current);
    const response = await fetchPublicUrl(current, {
      headers,
      redirect: "manual",
      maxBytes: MAX_SEGMENT_BYTES,
    });

    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      if (!location) {
        throw new Error("Redirect sem location");
      }
      current = new URL(location, current).toString();
      continue;
    }

    return { response, finalUrl: current };
  }

  throw new Error("Muitos redirects");
}

export async function GET(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  // HLS gera muitas requisições (manifest + segmentos + chaves)
  const limited = rateLimit(`proxy:${ip}`, 300, 60_000);
  if (!limited.ok) {
    return NextResponse.json({ error: "Muitas requisições. Tente novamente em breve." }, { status: 429 });
  }

  const target = request.nextUrl.searchParams.get("url");
  if (!target) {
    return NextResponse.json({ error: "Parâmetro url é obrigatório" }, { status: 400 });
  }

  const referrer = request.nextUrl.searchParams.get("referrer") || undefined;
  if (referrer) {
    try {
      await assertPublicHttpUrl(referrer);
    } catch {
      return NextResponse.json({ error: "Referrer inválido" }, { status: 400 });
    }
  }

  try {
    await assertPublicHttpUrl(target);

    const upstreamHeaders: HeadersInit = {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      Accept: "*/*",
      ...(referrer
        ? { Referer: referrer, Origin: new URL(referrer).origin }
        : { Referer: new URL(target).origin }),
    };

    const { response, finalUrl } = await fetchWithSafeRedirects(target, upstreamHeaders);

    if (!response.ok) {
      return NextResponse.json(
        { error: `Upstream falhou (${response.status})` },
        { status: response.status || 502 }
      );
    }

    const contentType = response.headers.get("content-type") || "";
    const headers = new Headers();
    headers.set("Cache-Control", "no-store");
    // Evita bloqueio quando a página está em 127.0.0.1 e o rewrite usava localhost (ou vice-versa)
    headers.set("Access-Control-Allow-Origin", "*");

    const maxBytes = PLAYLIST_PATH_RE.test(pathOf(finalUrl)) ? MAX_PLAYLIST_BYTES : MAX_SEGMENT_BYTES;
    const bytes = await readLimitedBytes(response, maxBytes);

    if (isLikelyPlaylist(finalUrl, contentType, bytes)) {
      const text = new TextDecoder().decode(bytes);
      // Caminho relativo: funciona com 127.0.0.1, localhost e domínio publicado
      const proxyBase = "/api/proxy";
      const rewritten = rewritePlaylistUrls(text, finalUrl, proxyBase, referrer);
      headers.set("Content-Type", "application/vnd.apple.mpegurl");
      return new NextResponse(rewritten, { status: 200, headers });
    }

    const path = pathOf(finalUrl).toLowerCase();
    if (path.endsWith(".key")) {
      // Upstream Pluto às vezes marca .key como mpegurl — não repassar isso
      headers.set("Content-Type", "application/octet-stream");
    } else if (contentType) {
      headers.set("Content-Type", contentType);
    }

    return new NextResponse(Buffer.from(bytes), { status: 200, headers });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro no proxy";
    const status =
      message.includes("bloqueado") ||
      message.includes("não permitido") ||
      message.includes("inválida") ||
      message.includes("Credenciais")
        ? 400
        : 502;
    return NextResponse.json({ error: message }, { status });
  }
}
