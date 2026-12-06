'use client';

import { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { Channel } from '@/lib/types';
import { useAppStore } from '@/lib/store';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Settings,
  Loader2,
} from 'lucide-react';

interface VideoPlayerProps {
  channel: Channel;
  autoplay?: boolean;
}

export default function VideoPlayer({ channel, autoplay = true }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const { playerSettings, updatePlayerSettings } = useAppStore();
  
  // Initialize HLS player
  useEffect(() => {
    if (!videoRef.current) return;
    
    setIsLoading(true);
    setError(null);
    
    const video = videoRef.current;
    
    // Set initial volume from settings
    video.volume = playerSettings.volume;
    setVolume(playerSettings.volume);
    
    // Add error listener for video element
    const handleVideoError = () => {
      setIsLoading(false);
      setError('Erro ao carregar o vídeo. Verifique se o stream está disponível.');
    };
    
    video.addEventListener('error', handleVideoError);
    
    // Check if the URL is HLS
    if (channel.url.includes('.m3u8') || channel.url.includes('m3u')) {
      if (Hls.isSupported()) {
        // Use HLS.js
        const hls = new Hls({
          enableWorker: true,
          lowLatencyMode: false,
          backBufferLength: 90,
          maxBufferLength: 30,
          maxMaxBufferLength: 600,
          maxBufferSize: 60 * 1000 * 1000,
          maxBufferHole: 0.5,
          highBufferWatchdogPeriod: 2,
          nudgeOffset: 0.1,
          nudgeMaxRetry: 3,
          maxFragLookUpTolerance: 0.25,
          liveSyncDurationCount: 3,
          liveMaxLatencyDurationCount: Infinity,
          liveDurationInfinity: false,
          enableSoftwareAES: true,
          manifestLoadingTimeOut: 10000,
          manifestLoadingMaxRetry: 2,
          manifestLoadingRetryDelay: 1000,
          levelLoadingTimeOut: 10000,
          levelLoadingMaxRetry: 4,
          levelLoadingRetryDelay: 1000,
          fragLoadingTimeOut: 20000,
          fragLoadingMaxRetry: 6,
          fragLoadingRetryDelay: 1000,
          startFragPrefetch: false,
          testBandwidth: true,
          progressive: false,
          lowLatencyMode: false,
          fpsDroppedMonitoringPeriod: 5000,
          fpsDroppedMonitoringThreshold: 0.2,
          appendErrorMaxRetry: 3,
          xhrSetup: (xhr: XMLHttpRequest, url: string) => {
            xhr.withCredentials = false;
          },
        });
        
        hlsRef.current = hls;
        
        hls.loadSource(channel.url);
        hls.attachMedia(video);
        
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          setIsLoading(false);
          if (autoplay && playerSettings.autoplay) {
            video.play().catch(err => {
              console.error('Autoplay failed:', err);
              setError('Clique no play para iniciar');
            });
          }
        });
        
        hls.on(Hls.Events.ERROR, (event, data) => {
          console.error('HLS Error:', data);
          
          if (data.fatal) {
            setIsLoading(false);
            switch (data.type) {
              case Hls.ErrorTypes.NETWORK_ERROR:
                console.error('Network error, trying to recover...');
                setError('Erro de rede. Tentando reconectar...');
                setTimeout(() => {
                  hls.startLoad();
                }, 1000);
                break;
              case Hls.ErrorTypes.MEDIA_ERROR:
                console.error('Media error, trying to recover...');
                setError('Erro de mídia. Tentando recuperar...');
                hls.recoverMediaError();
                break;
              default:
                console.error('Fatal error, cannot recover');
                setError('Erro ao carregar o stream. O canal pode estar offline ou inacessível.');
                hls.destroy();
                break;
            }
          }
        });
        
        return () => {
          hls.destroy();
          hlsRef.current = null;
          video.removeEventListener('error', handleVideoError);
        };
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        // Native HLS support (Safari)
        video.src = channel.url;
        video.addEventListener('loadedmetadata', () => {
          setIsLoading(false);
          if (autoplay && playerSettings.autoplay) {
            video.play().catch(err => {
              console.error('Autoplay failed:', err);
              setError('Clique no play para iniciar');
            });
          }
        });
      } else {
        setError('HLS não suportado neste navegador');
        setIsLoading(false);
      }
    } else {
      // Regular video source
      video.src = channel.url;
      video.addEventListener('loadedmetadata', () => {
        setIsLoading(false);
        if (autoplay && playerSettings.autoplay) {
          video.play().catch(err => {
            console.error('Autoplay failed:', err);
            setError('Clique no play para iniciar');
          });
        }
      });
    }
    
    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
      video.removeEventListener('error', handleVideoError);
    };
  }, [channel.url, autoplay, playerSettings.autoplay, playerSettings.volume]);
  
  // Handle play/pause
  const togglePlay = () => {
    if (!videoRef.current) return;
    
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };
  
  // Handle volume
  const handleVolumeChange = (value: number | readonly number[]) => {
    const newVolume = Array.isArray(value) ? value[0] : value;
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
      setVolume(newVolume);
      setIsMuted(newVolume === 0);
      updatePlayerSettings({ volume: newVolume });
    }
  };
  
  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };
  
  // Handle fullscreen
  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };
  
  // Auto-hide controls
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    
    const handleMouseMove = () => {
      setShowControls(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        if (isPlaying && !error) {
          setShowControls(false);
        }
      }, 3000);
    };
    
    containerRef.current?.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      clearTimeout(timeout);
      containerRef.current?.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isPlaying, error]);
  
  return (
    <div
      ref={containerRef}
      className="relative bg-black rounded-lg overflow-hidden aspect-video w-full"
    >
      <video
        ref={videoRef}
        className="w-full h-full"
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onClick={togglePlay}
      />
      
      {/* Loading overlay */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <div className="text-center">
            <Loader2 className="w-12 h-12 animate-spin text-white mx-auto mb-4" />
            <p className="text-white">Carregando stream...</p>
          </div>
        </div>
      )}
      
      {/* Error overlay */}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/70">
          <div className="text-center px-4">
            <p className="text-white text-lg mb-4">{error}</p>
            <Button onClick={() => window.location.reload()} variant="outline">
              Tentar Novamente
            </Button>
          </div>
        </div>
      )}
      
      {/* Channel info overlay */}
      <div
        className={`absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/70 to-transparent transition-opacity ${
          showControls ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="flex items-center gap-3">
          {channel.logo && (
            <img src={channel.logo} alt={channel.name} className="w-12 h-12 object-contain" />
          )}
          <div>
            <h3 className="text-white font-semibold">{channel.name}</h3>
            <p className="text-white/70 text-sm">{channel.group}</p>
          </div>
          {channel.quality && (
            <span className="ml-auto px-2 py-1 bg-blue-600 text-white text-xs rounded">
              {channel.quality}
            </span>
          )}
        </div>
      </div>
      
      {/* Controls */}
      <div
        className={`absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent transition-opacity ${
          showControls ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={togglePlay}
            className="text-white hover:text-white hover:bg-white/20"
          >
            {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
          </Button>
          
          <div className="flex items-center gap-2 flex-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMute}
              className="text-white hover:text-white hover:bg-white/20"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-5 h-5" />
              ) : (
                <Volume2 className="w-5 h-5" />
              )}
            </Button>
            <Slider
              value={[isMuted ? 0 : volume]}
              max={1}
              step={0.01}
              onValueChange={handleVolumeChange}
              className="w-24"
            />
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleFullscreen}
            className="text-white hover:text-white hover:bg-white/20"
          >
            {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
          </Button>
        </div>
      </div>
    </div>
  );
}
