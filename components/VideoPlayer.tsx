"use client";

import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import { Channel } from "@/lib/types";
import { Loader2, Maximize2, Pause, Play, Volume2, VolumeX } from "lucide-react";

interface VideoPlayerProps {
  channel: Channel | null;
}

function proxiedUrl(channel: Channel): string {
  const params = new URLSearchParams({ url: channel.url });
  if (channel.referrer) params.set("referrer", channel.referrer);
  return `/api/proxy?${params.toString()}`;
}

function isHlsUrl(url: string): boolean {
  return (
    url.includes(".m3u8") ||
    url.includes(".m3u") ||
    url.includes("/hls/") ||
    url.includes("playlist") ||
    url.includes("manifest")
  );
}

export default function VideoPlayer({ channel }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !channel) return;

    let cancelled = false;
    let networkRetries = 0;
    const maxNetworkRetries = 3;

    setLoading(true);
    setError(null);
    setPlaying(false);

    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    const src = proxiedUrl(channel);
    const hlsNeeded = isHlsUrl(channel.url);

    if (hlsNeeded && Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: false,
        maxBufferLength: 30,
        fragLoadingMaxRetry: 4,
        manifestLoadingMaxRetry: 3,
        // Playlists longas (JWT Pluto) precisam de URL completa sem truncar
        xhrSetup(xhr) {
          xhr.withCredentials = false;
        },
      });
      hlsRef.current = hls;
      hls.loadSource(src);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        if (cancelled) return;
        setLoading(false);
        setError(null);
        networkRetries = 0;
        video.play().then(() => setPlaying(true)).catch(() => {
          setError("Clique em play para iniciar");
        });
      });

      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (cancelled || !data.fatal) return;
        setLoading(false);

        if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
          networkRetries += 1;
          if (networkRetries <= maxNetworkRetries) {
            setError(`Erro de rede no stream. Tentando novamente (${networkRetries}/${maxNetworkRetries})...`);
            hls.startLoad();
            return;
          }
          setError(
            "Não foi possível carregar este stream (rede/CORS ou link offline). Tente outro canal — streams públicos caem com frequência."
          );
          hls.stopLoad();
          return;
        }

        if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
          setError("Erro de mídia. Recuperando...");
          hls.recoverMediaError();
          return;
        }

        setError("Não foi possível reproduzir este canal (formato ou DRM incompatível).");
      });
    } else if (video.canPlayType("application/vnd.apple.mpegurl") || !hlsNeeded) {
      video.src = src;
      const onLoaded = () => {
        if (cancelled) return;
        setLoading(false);
        video.play().then(() => setPlaying(true)).catch(() => {
          setError("Clique em play para iniciar");
        });
      };
      const onError = () => {
        if (cancelled) return;
        setLoading(false);
        setError(
          "Falha ao carregar o stream. O link pode estar offline ou bloqueado pelo provedor."
        );
      };
      video.addEventListener("loadedmetadata", onLoaded);
      video.addEventListener("error", onError);
      return () => {
        cancelled = true;
        video.removeEventListener("loadedmetadata", onLoaded);
        video.removeEventListener("error", onError);
        if (hlsRef.current) {
          hlsRef.current.destroy();
          hlsRef.current = null;
        }
      };
    } else {
      setLoading(false);
      setError("HLS não suportado neste navegador");
    }

    return () => {
      cancelled = true;
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [channel]);

  if (!channel) {
    return (
      <div className="flex aspect-video w-full items-center justify-center rounded-2xl border border-white/10 bg-[#0d1117]">
        <div className="px-6 text-center">
          <p className="text-lg font-medium text-white">Selecione um canal</p>
          <p className="mt-2 text-sm text-white/50">
            Playlists públicas do projeto iptv-org
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black">
      <video
        ref={videoRef}
        className="aspect-video w-full"
        playsInline
        controls={false}
        onClick={() => {
          const video = videoRef.current;
          if (!video) return;
          if (video.paused) {
            video.play();
            setPlaying(true);
          } else {
            video.pause();
            setPlaying(false);
          }
        }}
      />

      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/60">
          <div className="flex items-center gap-3 text-white">
            <Loader2 className="h-6 w-6 animate-spin" />
            <span>Carregando {channel.name}...</span>
          </div>
        </div>
      )}

      {error && !loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/70 p-4">
          <p className="max-w-md text-center text-sm text-white/90">{error}</p>
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/90 to-transparent p-4">
        <button
          type="button"
          className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          onClick={() => {
            const video = videoRef.current;
            if (!video) return;
            if (video.paused) {
              video.play();
              setPlaying(true);
            } else {
              video.pause();
              setPlaying(false);
            }
          }}
        >
          {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
        </button>

        <button
          type="button"
          className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          onClick={() => {
            const video = videoRef.current;
            if (!video) return;
            video.muted = !video.muted;
            setMuted(video.muted);
          }}
        >
          {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </button>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-white">{channel.name}</p>
          <p className="truncate text-xs text-white/50">{channel.group}</p>
        </div>

        <button
          type="button"
          className="rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          onClick={() => {
            const video = videoRef.current;
            if (!video) return;
            if (document.fullscreenElement) {
              document.exitFullscreen();
            } else {
              video.parentElement?.requestFullscreen();
            }
          }}
        >
          <Maximize2 className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
