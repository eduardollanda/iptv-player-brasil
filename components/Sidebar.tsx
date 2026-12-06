'use client';

import { useAppStore } from '@/lib/store';
import { categories } from '@/lib/categories';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { getCategoryForChannel } from '@/lib/categories';
import { Heart, Settings, List, X } from 'lucide-react';
import { useMemo } from 'react';
import { useRouter } from 'next/navigation';

export default function Sidebar() {
  const router = useRouter();
  const { 
    channels, 
    selectedCategory, 
    setSelectedCategory,
    isSidebarOpen,
    toggleSidebar 
  } = useAppStore();
  
  // Count channels per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: channels.length };
    
    channels.forEach(channel => {
      const category = getCategoryForChannel(channel.name, channel.group);
      counts[category.id] = (counts[category.id] || 0) + 1;
    });
    
    return counts;
  }, [channels]);
  
  if (!isSidebarOpen) {
    return (
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 md:hidden"
      >
        <List className="w-6 h-6" />
      </Button>
    );
  }
  
  return (
    <>
      {/* Mobile overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-40 md:hidden"
        onClick={toggleSidebar}
      />
      
      {/* Sidebar */}
      <aside className="fixed md:sticky top-0 left-0 h-screen w-64 bg-card border-r z-50 md:z-0 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📺</span>
            <h1 className="font-bold text-lg">IPTV Player</h1>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleSidebar}
            className="md:hidden"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
        
        {/* Categories */}
        <ScrollArea className="flex-1">
          <div className="p-2">
            <div className="mb-4">
              <p className="text-xs font-semibold text-muted-foreground px-3 mb-2">
                CATEGORIAS
              </p>
              {categories.map(category => {
                const count = categoryCounts[category.id] || 0;
                const isActive = selectedCategory === category.id;
                
                return (
                  <Button
                    key={category.id}
                    variant={isActive ? 'secondary' : 'ghost'}
                    className="w-full justify-start mb-1"
                    onClick={() => {
                      setSelectedCategory(category.id);
                      if (window.innerWidth < 768) {
                        toggleSidebar();
                      }
                    }}
                  >
                    <span className="mr-2 text-lg">{category.icon}</span>
                    <span className="flex-1 text-left">{category.name}</span>
                    {count > 0 && (
                      <Badge variant="outline" className="ml-auto">
                        {count}
                      </Badge>
                    )}
                  </Button>
                );
              })}
            </div>
            
            <div className="border-t pt-4">
              <p className="text-xs font-semibold text-muted-foreground px-3 mb-2">
                BIBLIOTECA
              </p>
              <Button
                variant="ghost"
                className="w-full justify-start mb-1"
                onClick={() => {
                  router.push('/favorites');
                  if (window.innerWidth < 768) {
                    toggleSidebar();
                  }
                }}
              >
                <Heart className="mr-2 w-5 h-5" />
                <span className="flex-1 text-left">Favoritos</span>
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start"
                onClick={() => {
                  router.push('/settings');
                  if (window.innerWidth < 768) {
                    toggleSidebar();
                  }
                }}
              >
                <Settings className="mr-2 w-5 h-5" />
                <span className="flex-1 text-left">Configurações</span>
              </Button>
            </div>
          </div>
        </ScrollArea>
        
        {/* Footer */}
        <div className="p-4 border-t text-center">
          <p className="text-xs text-muted-foreground">
            Total de canais: {channels.length}
          </p>
        </div>
      </aside>
    </>
  );
}
