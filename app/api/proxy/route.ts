import { NextRequest, NextResponse } from "next/server";
import { assertPublicHttpUrl, fetchPublicUrl, readLimitedText } from "@/lib/safe-fetch";
import { rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_PLAYLIST_BYTES = 2 * 1024 * 1024;
const MAX_SEGMENT_BYTES = 12 * 1024 * 1024;
const MAX_REDIRECTS = 3;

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
  const limited = rateLimit(`proxy:${ip}`, 120, 60_000);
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

    const { response, finalUrl } = await fetchWithSafeRedirects(target, {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      Accept: "*/*",
      ...(referrer ? { Referer: referrer } : {}),
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: `Upstream falhou (${response.status})` },
        { status: response.status || 502 }
      );
    }

    const contentType = response.headers.get("content-type") || "";
    const isPlaylist =
      contentType.includes("mpegurl") ||
      contentType.includes("m3u") ||
      finalUrl.includes(".m3u8") ||
      finalUrl.includes(".m3u");

    const headers = new Headers();
    headers.set("Cache-Control", "no-store");

    if (isPlaylist) {
      const text = await readLimitedText(response, MAX_PLAYLIST_BYTES);
      const proxyBase = `${request.nextUrl.origin}/api/proxy`;
      const rewritten = rewritePlaylistUrls(text, finalUrl, proxyBase);
      headers.set("Content-Type", "application/vnd.apple.mpegurl");
      return new NextResponse(rewritten, { status: 200, headers });
    }

    const lengthHeader = response.headers.get("content-length");
    if (lengthHeader && Number(lengthHeader) > MAX_SEGMENT_BYTES) {
      return NextResponse.json({ error: "Segmento grande demais" }, { status: 413 });
    }

    if (!response.body) {
      return NextResponse.json({ error: "Resposta vazia" }, { status: 502 });
    }

    if (contentType) headers.set("Content-Type", contentType);

    // Stream with a hard byte budget
    const reader = response.body.getReader();
    let total = 0;
    const stream = new ReadableStream<Uint8Array>({
      async pull(controller) {
        const { done, value } = await reader.read();
        if (done) {
          controller.close();
          return;
        }
        total += value.byteLength;
        if (total > MAX_SEGMENT_BYTES) {
          controller.error(new Error("Segmento grande demais"));
          reader.cancel().catch(() => undefined);
          return;
        }
        controller.enqueue(value);
      },
      cancel() {
        reader.cancel().catch(() => undefined);
      },
    });

    return new NextResponse(stream, { status: 200, headers });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro no proxy";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
