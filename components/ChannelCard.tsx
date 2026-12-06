'use client';

import { Channel } from '@/lib/types';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Heart, Play } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { useRouter } from 'next/navigation';

interface ChannelCardProps {
  channel: Channel;
}

export default function ChannelCard({ channel }: ChannelCardProps) {
  const router = useRouter();
  const { favorites, toggleFavorite } = useAppStore();
  const isFavorite = favorites.has(channel.id);
  
  const handlePlay = () => {
    router.push(`/player/${channel.id}`);
  };
  
  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(channel.id);
  };
  
  return (
    <Card
      className="group relative overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105"
      onClick={handlePlay}
    >
      <CardContent className="p-0">
        <div className="relative aspect-video bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
          {channel.logo ? (
            <img
              src={channel.logo}
              alt={channel.name}
              className="w-full h-full object-contain p-4"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          ) : (
            <div className="text-4xl">📺</div>
          )}
          
          {/* Play overlay */}
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="bg-white/90 rounded-full p-4">
              <Play className="w-8 h-8 text-black fill-black" />
            </div>
          </div>
          
          {/* Quality badge */}
          {channel.quality && (
            <Badge className="absolute top-2 left-2 bg-blue-600">
              {channel.quality}
            </Badge>
          )}
          
          {/* Favorite button */}
          <button
            onClick={handleToggleFavorite}
            className="absolute top-2 right-2 p-2 bg-black/60 rounded-full hover:bg-black/80 transition-colors"
          >
            <Heart
              className={`w-5 h-5 ${
                isFavorite ? 'fill-red-500 text-red-500' : 'text-white'
              }`}
            />
          </button>
        </div>
        
        <div className="p-3">
          <h3 className="font-semibold text-sm line-clamp-1 mb-1">{channel.name}</h3>
          <p className="text-xs text-muted-foreground line-clamp-1">{channel.group}</p>
        </div>
      </CardContent>
    </Card>
  );
}
