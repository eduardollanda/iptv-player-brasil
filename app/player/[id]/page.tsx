'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import VideoPlayer from '@/components/VideoPlayer';
import ChannelCard from '@/components/ChannelCard';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Heart } from 'lucide-react';
import { Channel } from '@/lib/types';

export const dynamic = 'force-dynamic';

export default function PlayerPage() {
  const params = useParams();
  const router = useRouter();
  const { channels, setCurrentChannel, favorites, toggleFavorite } = useAppStore();
  const [channel, setChannel] = useState<Channel | null>(null);
  const [relatedChannels, setRelatedChannels] = useState<Channel[]>([]);
  
  useEffect(() => {
    const channelId = params.id as string;
    const foundChannel = channels.find(c => c.id === channelId);
    
    if (foundChannel) {
      setChannel(foundChannel);
      setCurrentChannel(foundChannel);
      
      // Get related channels from same group
      const related = channels
        .filter(c => c.group === foundChannel.group && c.id !== foundChannel.id)
        .slice(0, 8);
      setRelatedChannels(related);
    }
  }, [params.id, channels, setCurrentChannel]);
  
  if (!channel) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Canal não encontrado</h2>
          <Button onClick={() => router.push('/')}>
            Voltar para Home
          </Button>
        </div>
      </div>
    );
  }
  
  const isFavorite = favorites.has(channel.id);
  
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push('/')}
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-3 flex-1">
              {channel.logo && (
                <img
                  src={channel.logo}
                  alt={channel.name}
                  className="w-10 h-10 object-contain"
                />
              )}
              <div>
                <h1 className="text-xl font-bold">{channel.name}</h1>
                <p className="text-sm text-muted-foreground">{channel.group}</p>
              </div>
            </div>
            <Button
              variant={isFavorite ? 'default' : 'outline'}
              onClick={() => toggleFavorite(channel.id)}
            >
              <Heart
                className={`w-4 h-4 mr-2 ${isFavorite ? 'fill-current' : ''}`}
              />
              {isFavorite ? 'Favoritado' : 'Favoritar'}
            </Button>
          </div>
        </div>
      </div>
      
      {/* Player */}
      <div className="container mx-auto px-4 py-6">
        <div className="max-w-6xl mx-auto">
          <VideoPlayer channel={channel} />
          
          {/* Channel Info */}
          <div className="mt-6 p-4 bg-card rounded-lg border">
            <div className="flex items-start gap-4">
              {channel.logo && (
                <img
                  src={channel.logo}
                  alt={channel.name}
                  className="w-16 h-16 object-contain"
                />
              )}
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-2">{channel.name}</h2>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                    {channel.group}
                  </span>
                  {channel.quality && (
                    <span className="px-3 py-1 bg-blue-600/10 text-blue-600 rounded-full text-sm">
                      {channel.quality}
                    </span>
                  )}
                  {channel.country && (
                    <span className="px-3 py-1 bg-green-600/10 text-green-600 rounded-full text-sm">
                      {channel.country}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
          
          {/* Related Channels */}
          {relatedChannels.length > 0 && (
            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4">Canais Relacionados</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {relatedChannels.map(relatedChannel => (
                  <ChannelCard key={relatedChannel.id} channel={relatedChannel} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
