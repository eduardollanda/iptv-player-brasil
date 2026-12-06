export interface Channel {
  id: string;
  name: string;
  url: string;
  logo?: string;
  group: string;
  tvgId?: string;
  country?: string;
  language?: string;
  quality?: 'SD' | 'HD' | 'FHD' | '4K';
}

export interface Playlist {
  id: string;
  name: string;
  url: string;
  channels: Channel[];
  lastUpdated: Date;
  isActive: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  keywords: string[];
  color: string;
}

export interface Favorite {
  channelId: string;
  addedAt: Date;
}

export interface WatchHistory {
  channelId: string;
  watchedAt: Date;
  duration: number;
}

export interface EPGProgram {
  channelId: string;
  title: string;
  description?: string;
  start: Date;
  end: Date;
  category?: string;
}

export interface PlayerSettings {
  volume: number;
  quality: 'auto' | 'high' | 'medium' | 'low';
  autoplay: boolean;
  pip: boolean;
}
