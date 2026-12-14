"use client";

import { useEffect, useMemo, useState } from "react";
import { Loader2, Radio, RefreshCw, Search } from "lucide-react";
import VideoPlayer from "@/components/VideoPlayer";
import ChannelList from "@/components/ChannelList";
import { playlistSources } from "@/lib/sources";
import { Channel, PlaylistSource } from "@/lib/types";

interface PlaylistResponse {
  source: PlaylistSource;
  count: number;
  channels: Channel[];
  error?: string;
}

export default function Home() {
  const [sourceId, setSourceId] = useState("br");
  const [channels, setChannels] = useState<Channel[]>([]);
  const [active, setActive] = useState<Channel | null>(null);
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [count, setCount] = useState(0);

  async function loadPlaylist(id: string) {
    setLoading(true);
    setError(null);
    setActive(null);
    try {
      const res = await fetch(`/api/playlist?source=${encodeURIComponent(id)}`, {
        cache: "no-store",
      });
      const data = (await res.json()) as PlaylistResponse;
      if (!res.ok) {
        throw new Error(data.error || "Falha ao carregar playlist");
      }
      setChannels(data.channels);
      setCount(data.count);
      setGroup("all");
      setQuery("");
    } catch (err) {
      setChannels([]);
      setCount(0);
      setError(err instanceof Error ? err.message : "Erro ao carregar");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPlaylist(sourceId);
  }, [sourceId]);

  const groups = useMemo(() => {
    const set = new Set(channels.map((c) => c.group));
    return ["all", ...Array.from(set).sort((a, b) => a.localeCompare(b, "pt-BR"))];
  }, [channels]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return channels.filter((channel) => {
      if (group !== "all" && channel.group !== group) return false;
      if (!q) return true;
      return (
        channel.name.toLowerCase().includes(q) ||
        channel.group.toLowerCase().includes(q)
      );
    });
  }, [channels, group, query]);

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
            <Radio className="h-3.5 w-3.5" />
            Fonte: iptv-org
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            IPTV-Org Player
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-white/55">
            Consome as playlists públicas do repositório{" "}
            <a
              className="text-emerald-300 underline-offset-2 hover:underline"
              href="https://github.com/iptv-org/iptv"
              target="_blank"
              rel="noreferrer"
            >
              iptv-org/iptv
            </a>
            . Padrão: canais do Brasil. Streams públicos podem falhar ou sair do ar.
          </p>
        </div>

        <button
          type="button"
          onClick={() => loadPlaylist(sourceId)}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm text-white hover:bg-white/10"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          Atualizar
        </button>
      </header>

      <section className="mb-5 grid gap-3 md:grid-cols-[220px_1fr_220px]">
        <select
          value={sourceId}
          onChange={(e) => setSourceId(e.target.value)}
          className="rounded-xl border border-white/15 bg-[#101826] px-3 py-2.5 text-sm text-white outline-none"
        >
          {playlistSources.map((source) => (
            <option key={source.id} value={source.id}>
              {source.name}
            </option>
          ))}
        </select>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar canal..."
            className="w-full rounded-xl border border-white/15 bg-[#101826] py-2.5 pl-10 pr-3 text-sm text-white outline-none placeholder:text-white/35"
          />
        </div>

        <select
          value={group}
          onChange={(e) => setGroup(e.target.value)}
          className="rounded-xl border border-white/15 bg-[#101826] px-3 py-2.5 text-sm text-white outline-none"
        >
          {groups.map((g) => (
            <option key={g} value={g}>
              {g === "all" ? `Todos os grupos (${count})` : g}
            </option>
          ))}
        </select>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-4">
          <VideoPlayer channel={active} />
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/55">
            {loading ? (
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                Carregando playlist...
              </div>
            ) : error ? (
              <p className="text-red-300">{error}</p>
            ) : (
              <p>
                {filtered.length} canais exibidos · playlist{" "}
                <span className="text-white">{playlistSources.find((s) => s.id === sourceId)?.name}</span>
              </p>
            )}
          </div>
        </div>

        <div>
          {loading ? (
            <div className="flex h-64 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
              <Loader2 className="h-8 w-8 animate-spin text-emerald-300" />
            </div>
          ) : (
            <ChannelList
              channels={filtered}
              activeId={active?.id}
              onSelect={setActive}
            />
          )}
        </div>
      </div>
    </main>
  );
}
