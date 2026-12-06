import { Favorite, WatchHistory, PlayerSettings, Playlist } from './types';

const STORAGE_KEYS = {
  PLAYLISTS: 'iptv_playlists',
  FAVORITES: 'iptv_favorites',
  HISTORY: 'iptv_history',
  SETTINGS: 'iptv_settings',
  ACTIVE_PLAYLIST: 'iptv_active_playlist',
};

export const storage = {
  // Playlists
  getPlaylists(): Playlist[] {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.PLAYLISTS);
    return data ? JSON.parse(data) : [];
  },

  savePlaylists(playlists: Playlist[]): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.PLAYLISTS, JSON.stringify(playlists));
  },

  addPlaylist(playlist: Playlist): void {
    const playlists = this.getPlaylists();
    playlists.push(playlist);
    this.savePlaylists(playlists);
  },

  updatePlaylist(id: string, updates: Partial<Playlist>): void {
    const playlists = this.getPlaylists();
    const index = playlists.findIndex(p => p.id === id);
    if (index !== -1) {
      playlists[index] = { ...playlists[index], ...updates };
      this.savePlaylists(playlists);
    }
  },

  deletePlaylist(id: string): void {
    const playlists = this.getPlaylists().filter(p => p.id !== id);
    this.savePlaylists(playlists);
  },

  // Favorites
  getFavorites(): Favorite[] {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.FAVORITES);
    return data ? JSON.parse(data, (key, value) => {
      if (key === 'addedAt') return new Date(value);
      return value;
    }) : [];
  },

  saveFavorites(favorites: Favorite[]): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
  },

  toggleFavorite(channelId: string): boolean {
    const favorites = this.getFavorites();
    const index = favorites.findIndex(f => f.channelId === channelId);
    
    if (index !== -1) {
      favorites.splice(index, 1);
      this.saveFavorites(favorites);
      return false;
    } else {
      favorites.push({ channelId, addedAt: new Date() });
      this.saveFavorites(favorites);
      return true;
    }
  },

  isFavorite(channelId: string): boolean {
    return this.getFavorites().some(f => f.channelId === channelId);
  },

  // Watch History
  getHistory(): WatchHistory[] {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.HISTORY);
    return data ? JSON.parse(data, (key, value) => {
      if (key === 'watchedAt') return new Date(value);
      return value;
    }) : [];
  },

  saveHistory(history: WatchHistory[]): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  },

  addToHistory(channelId: string, duration: number = 0): void {
    const history = this.getHistory();
    const existingIndex = history.findIndex(h => h.channelId === channelId);
    
    if (existingIndex !== -1) {
      history.splice(existingIndex, 1);
    }
    
    history.unshift({
      channelId,
      watchedAt: new Date(),
      duration,
    });
    
    // Keep only last 50 items
    if (history.length > 50) {
      history.splice(50);
    }
    
    this.saveHistory(history);
  },

  clearHistory(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
  },

  // Settings
  getSettings(): PlayerSettings {
    if (typeof window === 'undefined') {
      return {
        volume: 0.7,
        quality: 'auto',
        autoplay: true,
        pip: true,
      };
    }
    
    const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return data ? JSON.parse(data) : {
      volume: 0.7,
      quality: 'auto',
      autoplay: true,
      pip: true,
    };
  },

  saveSettings(settings: PlayerSettings): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  },

  updateSettings(updates: Partial<PlayerSettings>): void {
    const settings = this.getSettings();
    this.saveSettings({ ...settings, ...updates });
  },

  // Active Playlist
  getActivePlaylistId(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(STORAGE_KEYS.ACTIVE_PLAYLIST);
  },

  setActivePlaylistId(id: string): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.ACTIVE_PLAYLIST, id);
  },
};
