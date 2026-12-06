'use client';

import { useEffect, useRef } from 'react';
import { useAppStore } from '@/lib/store';
import Sidebar from '@/components/Sidebar';
import SearchBar from '@/components/SearchBar';
import ChannelGrid from '@/components/ChannelGrid';
import PlaylistManager from '@/components/PlaylistManager';
import { categories } from '@/lib/categories';

export const dynamic = 'force-dynamic';

export default function Home() {
  const { initialize, selectedCategory } = useAppStore();
  const initialized = useRef(false);
  
  // Initialize store on mount (will auto-load sample playlist if needed)
  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true;
      initialize();
    }
  }, [initialize]);
  
  const currentCategory = categories.find(c => c.id === selectedCategory);
  
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto p-6 max-w-7xl">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold flex items-center gap-2">
                  {currentCategory?.icon} {currentCategory?.name}
                </h1>
                <p className="text-muted-foreground">
                  Selecione um canal para assistir
                </p>
              </div>
              <PlaylistManager />
            </div>
            
            <SearchBar />
          </div>
          
          {/* Channel Grid */}
          <ChannelGrid />
        </div>
      </main>
    </div>
  );
}
