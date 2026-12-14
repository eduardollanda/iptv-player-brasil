import { NextRequest, NextResponse } from "next/server";
import { getSourceById, playlistSources } from "@/lib/sources";
import { parseM3U } from "@/lib/m3u";
import { fetchPublicUrl, readLimitedText } from "@/lib/safe-fetch";
import { rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_PLAYLIST_BYTES = 5 * 1024 * 1024;

export async function GET(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const limited = rateLimit(`playlist:${ip}`, 30, 60_000);
  if (!limited.ok) {
    return NextResponse.json({ error: "Muitas requisições. Tente novamente em breve." }, { status: 429 });
  }

  const sourceId = request.nextUrl.searchParams.get("source") || "br";
  const allowedIds = new Set(playlistSources.map((s) => s.id));
  if (!allowedIds.has(sourceId)) {
    return NextResponse.json(
      { error: "Fonte de playlist não permitida", sources: playlistSources },
      { status: 400 }
    );
  }

  const source = getSourceById(sourceId);

  try {
    const response = await fetchPublicUrl(source.url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; IPTV-Org-Player/1.0)",
        Accept: "*/*",
      },
      maxBytes: MAX_PLAYLIST_BYTES,
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: `Falha ao baixar playlist (${response.status})`, sources: playlistSources },
        { status: 502 }
      );
    }

    const text = await readLimitedText(response, MAX_PLAYLIST_BYTES);
    const channels = parseM3U(text);

    return NextResponse.json({
      source,
      count: channels.length,
      channels,
      sources: playlistSources,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro desconhecido";
    return NextResponse.json(
      { error: `Erro ao carregar playlist: ${message}`, sources: playlistSources },
      { status: 500 }
    );
  }
}
