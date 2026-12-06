'use client';

import { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import Sidebar from '@/components/Sidebar';
import ChannelCard from '@/components/ChannelCard';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Heart } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function FavoritesPage() {
  const router = useRouter();
  const { channels, favorites } = useAppStore();
  
  const favoriteChannels = useMemo(() => {
    return channels.filter(channel => favorites.has(channel.id));
  }, [channels, favorites]);
  
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto p-6 max-w-7xl">
          <div className="mb-6">
            <div className="flex items-center gap-4 mb-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => router.push('/')}
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-3xl font-bold flex items-center gap-2">
                  <Heart className="w-8 h-8 fill-red-500 text-red-500" />
                  Meus Favoritos
                </h1>
                <p className="text-muted-foreground">
                  {favoriteChannels.length} {favoriteChannels.length === 1 ? 'canal' : 'canais'}
                </p>
              </div>
            </div>
          </div>
          
          {favoriteChannels.length === 0 ? (
            <div className="flex items-center justify-center h-[60vh]">
              <div className="text-center">
                <Heart className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-semibold mb-2">Nenhum favorito ainda</h3>
                <p className="text-muted-foreground mb-4">
                  Clique no coração em qualquer canal para adicioná-lo aos favoritos
                </p>
                <Button onClick={() => router.push('/')}>
                  Explorar Canais
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {favoriteChannels.map(channel => (
                <ChannelCard key={channel.id} channel={channel} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
