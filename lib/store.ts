import { create } from 'zustand';
import { Channel, Playlist, PlayerSettings } from './types';
import { storage } from './storage';

interface AppState {
  // Playlists
  playlists: Playlist[];
  activePlaylistId: string | null;
  
  // Channels
  channels: Channel[];
  currentChannel: Channel | null;
  
  // UI State
  selectedCategory: string;
  searchQuery: string;
  isPlayerFullscreen: boolean;
  isSidebarOpen: boolean;
  
  // Player
  playerSettings: PlayerSettings;
  
  // Favorites
  favorites: Set<string>;
  
  // Actions
  setPlaylists: (playlists: Playlist[]) => void;
  addPlaylist: (playlist: Playlist) => void;
  deletePlaylist: (id: string) => void;
  setActivePlaylist: (id: string) => void;
  
  setChannels: (channels: Channel[]) => void;
  setCurrentChannel: (channel: Channel | null) => void;
  
  setSelectedCategory: (category: string) => void;
  setSearchQuery: (query: string) => void;
  setPlayerFullscreen: (fullscreen: boolean) => void;
  toggleSidebar: () => void;
  
  updatePlayerSettings: (settings: Partial<PlayerSettings>) => void;
  
  toggleFavorite: (channelId: string) => void;
  loadFavorites: () => void;
  
  initialize: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  // Initial state
  playlists: [],
  activePlaylistId: null,
  channels: [],
  currentChannel: null,
  selectedCategory: 'all',
  searchQuery: '',
  isPlayerFullscreen: false,
  isSidebarOpen: true,
  playerSettings: storage.getSettings(),
  favorites: new Set<string>(),
  
  // Actions
  setPlaylists: (playlists) => {
    storage.savePlaylists(playlists);
    set({ playlists });
  },
  
  addPlaylist: (playlist) => {
    const playlists = [...get().playlists, playlist];
    storage.savePlaylists(playlists);
    
    // If this is the first playlist, make it active immediately
    if (playlists.length === 1) {
      storage.setActivePlaylistId(playlist.id);
      set({ 
        playlists,
        activePlaylistId: playlist.id,
        channels: playlist.channels
      });
    } else {
      set({ playlists });
    }
  },
  
  deletePlaylist: (id) => {
    const playlists = get().playlists.filter(p => p.id !== id);
    storage.savePlaylists(playlists);
    set({ playlists });
    
    // If deleted playlist was active, select another one
    if (get().activePlaylistId === id) {
      const newActive = playlists.find(p => p.isActive);
      set({ 
        activePlaylistId: newActive?.id || null,
        channels: newActive?.channels || []
      });
    }
  },
  
  setActivePlaylist: (id) => {
    const playlist = get().playlists.find(p => p.id === id);
    if (playlist) {
      storage.setActivePlaylistId(id);
      set({ 
        activePlaylistId: id,
        channels: playlist.channels
      });
    }
  },
  
  setChannels: (channels) => set({ channels }),
  
  setCurrentChannel: (channel) => {
    set({ currentChannel: channel });
    if (channel) {
      storage.addToHistory(channel.id);
    }
  },
  
  setSelectedCategory: (category) => set({ selectedCategory: category }),
  
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  setPlayerFullscreen: (fullscreen) => set({ isPlayerFullscreen: fullscreen }),
  
  toggleSidebar: () => set({ isSidebarOpen: !get().isSidebarOpen }),
  
  updatePlayerSettings: (updates) => {
    const newSettings = { ...get().playerSettings, ...updates };
    storage.saveSettings(newSettings);
    set({ playerSettings: newSettings });
  },
  
  toggleFavorite: (channelId) => {
    const favorites = new Set(get().favorites);
    if (favorites.has(channelId)) {
      favorites.delete(channelId);
    } else {
      favorites.add(channelId);
    }
    storage.toggleFavorite(channelId);
    set({ favorites });
  },
  
  loadFavorites: () => {
    const favs = storage.getFavorites();
    set({ favorites: new Set(favs.map(f => f.channelId)) });
  },
  
  initialize: () => {
    // Import sample data dynamically to avoid issues
    import('@/lib/sample-data').then(({ sampleChannels }) => {
      let playlists = storage.getPlaylists();
      
      // If no playlists exist, create a sample playlist
      if (playlists.length === 0) {
        const samplePlaylist = {
          id: 'sample-playlist',
          name: 'Canais Exemplo',
          url: 'sample',
          channels: sampleChannels,
          lastUpdated: new Date(),
          isActive: true,
        };
        playlists = [samplePlaylist];
        storage.savePlaylists(playlists);
        storage.setActivePlaylistId(samplePlaylist.id);
      }
      
      // Load favorites
      get().loadFavorites();
      
      // Set initial state
      const activeId = storage.getActivePlaylistId();
      const activePlaylist = playlists.find(p => p.id === activeId) || playlists[0];
      
      set({
        playlists,
        activePlaylistId: activePlaylist?.id || null,
        channels: activePlaylist?.channels || [],
        playerSettings: storage.getSettings(),
      });
    });
  },
}));
