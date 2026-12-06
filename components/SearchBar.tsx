'use client';

import { Input } from './ui/input';
import { Search, X } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { Button } from './ui/button';

export default function SearchBar() {
  const { searchQuery, setSearchQuery } = useAppStore();
  
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
      <Input
        type="text"
        placeholder="Buscar canais..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="pl-10 pr-10"
      />
      {searchQuery && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
          onClick={() => setSearchQuery('')}
        >
          <X className="w-4 h-4" />
        </Button>
      )}
    </div>
  );
}
