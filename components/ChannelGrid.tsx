'use client';

import { useMemo } from 'react';
import { useAppStore } from '@/lib/store';
import { getCategoryForChannel } from '@/lib/categories';
import ChannelCard from './ChannelCard';

export default function ChannelGrid() {
  const { channels, selectedCategory, searchQuery } = useAppStore();
  
  const filteredChannels = useMemo(() => {
    return channels.filter(channel => {
      // Filter by search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesName = channel.name.toLowerCase().includes(query);
        const matchesGroup = channel.group.toLowerCase().includes(query);
        if (!matchesName && !matchesGroup) return false;
      }
      
      // Filter by category
      if (selectedCategory !== 'all') {
        const channelCategory = getCategoryForChannel(channel.name, channel.group);
        if (channelCategory.id !== selectedCategory) return false;
      }
      
      return true;
    });
  }, [channels, selectedCategory, searchQuery]);
  
  if (channels.length === 0) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="text-center">
          <div className="text-6xl mb-4">📺</div>
          <h3 className="text-xl font-semibold mb-2">Nenhuma playlist carregada</h3>
          <p className="text-muted-foreground">
            Adicione uma playlist M3U para começar a assistir
          </p>
        </div>
      </div>
    );
  }
  
  if (filteredChannels.length === 0) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold mb-2">Nenhum canal encontrado</h3>
          <p className="text-muted-foreground">
            Tente ajustar os filtros ou busca
          </p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {filteredChannels.map(channel => (
        <ChannelCard key={channel.id} channel={channel} />
      ))}
    </div>
  );
}
