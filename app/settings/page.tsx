'use client';

import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { storage } from '@/lib/storage';
import Sidebar from '@/components/Sidebar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Trash2, Download, Settings as SettingsIcon } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function SettingsPage() {
  const router = useRouter();
  const { playerSettings, updatePlayerSettings, playlists, deletePlaylist } = useAppStore();
  
  const handleClearHistory = () => {
    if (confirm('Deseja limpar todo o histórico de visualização?')) {
      storage.clearHistory();
      alert('Histórico limpo com sucesso!');
    }
  };
  
  const handleDeletePlaylist = (id: string, name: string) => {
    if (confirm(`Deseja remover a playlist "${name}"?`)) {
      deletePlaylist(id);
    }
  };
  
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto p-6 max-w-4xl">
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
                  <SettingsIcon className="w-8 h-8" />
                  Configurações
                </h1>
                <p className="text-muted-foreground">
                  Personalize sua experiência
                </p>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            {/* Player Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Player de Vídeo</CardTitle>
                <CardDescription>
                  Configure o comportamento do player
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Reprodução Automática</p>
                    <p className="text-sm text-muted-foreground">
                      Iniciar automaticamente ao abrir um canal
                    </p>
                  </div>
                  <Switch
                    checked={playerSettings.autoplay}
                    onCheckedChange={(checked) => updatePlayerSettings({ autoplay: checked })}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Picture-in-Picture</p>
                    <p className="text-sm text-muted-foreground">
                      Ativar modo PiP quando disponível
                    </p>
                  </div>
                  <Switch
                    checked={playerSettings.pip}
                    onCheckedChange={(checked) => updatePlayerSettings({ pip: checked })}
                  />
                </div>
                
                <Separator />
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium">Volume Padrão</p>
                    <span className="text-sm text-muted-foreground">
                      {Math.round(playerSettings.volume * 100)}%
                    </span>
                  </div>
                  <Slider
                    value={[playerSettings.volume]}
                    max={1}
                    step={0.01}
                    onValueChange={(value) => {
                      const vol = Array.isArray(value) ? value[0] : value;
                      updatePlayerSettings({ volume: vol });
                    }}
                  />
                </div>
                
                <Separator />
                
                <div>
                  <p className="font-medium mb-2">Qualidade de Stream</p>
                  <Select
                    value={playerSettings.quality}
                    onValueChange={(value: any) => updatePlayerSettings({ quality: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="auto">Automática</SelectItem>
                      <SelectItem value="high">Alta</SelectItem>
                      <SelectItem value="medium">Média</SelectItem>
                      <SelectItem value="low">Baixa</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
            
            {/* Playlists */}
            <Card>
              <CardHeader>
                <CardTitle>Minhas Playlists</CardTitle>
                <CardDescription>
                  Gerencie suas playlists M3U/M3U8
                </CardDescription>
              </CardHeader>
              <CardContent>
                {playlists.length === 0 ? (
                  <p className="text-muted-foreground">Nenhuma playlist adicionada</p>
                ) : (
                  <div className="space-y-3">
                    {playlists.map(playlist => (
                      <div
                        key={playlist.id}
                        className="flex items-center justify-between p-3 border rounded-lg"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="font-medium">{playlist.name}</p>
                            {playlist.isActive && (
                              <Badge variant="default">Ativa</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {playlist.channels.length} canais
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeletePlaylist(playlist.id, playlist.name)}
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
            
            {/* Data Management */}
            <Card>
              <CardHeader>
                <CardTitle>Dados e Privacidade</CardTitle>
                <CardDescription>
                  Gerencie seus dados locais
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={handleClearHistory}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Limpar Histórico de Visualização
                </Button>
              </CardContent>
            </Card>
            
            {/* About */}
            <Card>
              <CardHeader>
                <CardTitle>Sobre</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Versão</span>
                  <span className="font-medium">1.0.0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Plataforma</span>
                  <span className="font-medium">Web</span>
                </div>
                <Separator className="my-3" />
                <p className="text-sm text-muted-foreground">
                  IPTV Player Brasil - Player moderno para streams M3U/M3U8
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
