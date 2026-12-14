import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALLOWED_PROTOCOLS = new Set(["http:", "https:"]);

function rewritePlaylistUrls(body: string, playlistUrl: string, proxyBase: string): string {
  return body
    .split(/\r?\n/)
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) return line;

      try {
        const absolute = new URL(trimmed, playlistUrl).toString();
        return `${proxyBase}?url=${encodeURIComponent(absolute)}`;
      } catch {
        return line;
      }
    })
    .join("\n");
}

export async function GET(request: NextRequest) {
  const target = request.nextUrl.searchParams.get("url");
  if (!target) {
    return NextResponse.json({ error: "Parâmetro url é obrigatório" }, { status: 400 });
  }

  let parsed: URL;
  try {
    parsed = new URL(target);
  } catch {
    return NextResponse.json({ error: "URL inválida" }, { status: 400 });
  }

  if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
    return NextResponse.json({ error: "Protocolo não permitido" }, { status: 400 });
  }

  const referrer = request.nextUrl.searchParams.get("referrer") || undefined;

  try {
    const upstream = await fetch(target, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept: "*/*",
        ...(referrer ? { Referer: referrer } : {}),
      },
      redirect: "follow",
      cache: "no-store",
    });

    if (!upstream.ok || !upstream.body) {
      return NextResponse.json(
        { error: `Upstream falhou (${upstream.status})` },
        { status: upstream.status || 502 }
      );
    }

    const contentType = upstream.headers.get("content-type") || "";
    const isPlaylist =
      contentType.includes("mpegurl") ||
      contentType.includes("m3u") ||
      target.includes(".m3u8") ||
      target.includes(".m3u");

    const headers = new Headers();
    headers.set("Access-Control-Allow-Origin", "*");
    headers.set("Cache-Control", "no-store");

    if (isPlaylist) {
      const text = await upstream.text();
      const proxyBase = `${request.nextUrl.origin}/api/proxy`;
      const rewritten = rewritePlaylistUrls(text, target, proxyBase);
      headers.set("Content-Type", "application/vnd.apple.mpegurl");
      return new NextResponse(rewritten, { status: 200, headers });
    }

    if (contentType) headers.set("Content-Type", contentType);
    return new NextResponse(upstream.body, { status: 200, headers });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro no proxy";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
