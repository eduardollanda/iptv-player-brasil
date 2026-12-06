'use client';

import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useAppStore } from '@/lib/store';
import { loadPlaylistFromUrl, loadPlaylistFromFile } from '@/lib/playlist-parser';
import { Playlist } from '@/lib/types';
import { Plus, Loader2, Upload, Link } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function PlaylistManager() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [playlistUrl, setPlaylistUrl] = useState('');
  const [playlistName, setPlaylistName] = useState('');
  const { addPlaylist } = useAppStore();
  
  const handleLoadFromUrl = async () => {
    if (!playlistUrl || !playlistName) {
      alert('Por favor, preencha todos os campos');
      return;
    }
    
    setIsLoading(true);
    try {
      const playlistId = `playlist-${Date.now()}`;
      const channels = await loadPlaylistFromUrl(playlistUrl, playlistId);
      
      const playlist: Playlist = {
        id: playlistId,
        name: playlistName,
        url: playlistUrl,
        channels,
        lastUpdated: new Date(),
        isActive: true,
      };
      
      addPlaylist(playlist);
      setIsOpen(false);
      setPlaylistUrl('');
      setPlaylistName('');
      alert(`Playlist "${playlistName}" adicionada com sucesso! ${channels.length} canais carregados.`);
    } catch (error) {
      console.error('Error loading playlist:', error);
      alert('Erro ao carregar playlist. Verifique a URL e tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleLoadFromFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !playlistName) {
      alert('Por favor, selecione um arquivo e dê um nome à playlist');
      return;
    }
    
    setIsLoading(true);
    try {
      const playlistId = `playlist-${Date.now()}`;
      const channels = await loadPlaylistFromFile(file, playlistId);
      
      const playlist: Playlist = {
        id: playlistId,
        name: playlistName,
        url: file.name,
        channels,
        lastUpdated: new Date(),
        isActive: true,
      };
      
      addPlaylist(playlist);
      setIsOpen(false);
      setPlaylistName('');
      alert(`Playlist "${playlistName}" adicionada com sucesso! ${channels.length} canais carregados.`);
    } catch (error) {
      console.error('Error loading playlist:', error);
      alert('Erro ao carregar playlist do arquivo.');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Adicionar Playlist
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Adicionar Nova Playlist</DialogTitle>
          <DialogDescription>
            Adicione uma playlist M3U/M3U8 via URL ou arquivo
          </DialogDescription>
        </DialogHeader>
        
        <Tabs defaultValue="url" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="url">
              <Link className="w-4 h-4 mr-2" />
              URL
            </TabsTrigger>
            <TabsTrigger value="file">
              <Upload className="w-4 h-4 mr-2" />
              Arquivo
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="url" className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">
                Nome da Playlist
              </label>
              <Input
                placeholder="Minha Playlist"
                value={playlistName}
                onChange={(e) => setPlaylistName(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">
                URL da Playlist M3U/M3U8
              </label>
              <Input
                placeholder="https://exemplo.com/playlist.m3u8"
                value={playlistUrl}
                onChange={(e) => setPlaylistUrl(e.target.value)}
              />
            </div>
            <Button
              onClick={handleLoadFromUrl}
              disabled={isLoading || !playlistUrl || !playlistName}
              className="w-full"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Carregando...
                </>
              ) : (
                'Adicionar Playlist'
              )}
            </Button>
          </TabsContent>
          
          <TabsContent value="file" className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">
                Nome da Playlist
              </label>
              <Input
                placeholder="Minha Playlist"
                value={playlistName}
                onChange={(e) => setPlaylistName(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">
                Arquivo M3U/M3U8
              </label>
              <Input
                type="file"
                accept=".m3u,.m3u8"
                onChange={handleLoadFromFile}
                disabled={isLoading || !playlistName}
              />
            </div>
            {isLoading && (
              <div className="flex items-center justify-center py-4">
                <Loader2 className="w-6 h-6 animate-spin" />
              </div>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
