import { NextRequest, NextResponse } from "next/server";
import { getSourceById, playlistSources } from "@/lib/sources";
import { parseM3U } from "@/lib/m3u";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const sourceId = request.nextUrl.searchParams.get("source") || "br";
  const customUrl = request.nextUrl.searchParams.get("url");

  const source = customUrl
    ? { id: "custom", name: "Custom", description: "", url: customUrl }
    : getSourceById(sourceId);

  try {
    const response = await fetch(source.url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; IPTV-Org-Player/1.0)",
        Accept: "*/*",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: `Falha ao baixar playlist (${response.status})`, sources: playlistSources },
        { status: 502 }
      );
    }

    const text = await response.text();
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
