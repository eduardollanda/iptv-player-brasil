import { Channel } from './types';
import { getCategoryForChannel } from './categories';

export async function parseM3U(content: string, playlistId: string): Promise<Channel[]> {
  const channels: Channel[] = [];
  const lines = content.split('\n').map(line => line.trim());
  
  let currentChannel: Partial<Channel> = {};
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    if (line.startsWith('#EXTINF:')) {
      // Parse channel info
      const infoMatch = line.match(/#EXTINF:(-?\d+)\s*(.*?),(.*)$/);
      if (!infoMatch) continue;
      
      const attributes = infoMatch[2];
      const channelName = infoMatch[3].trim();
      
      // Extract attributes
      const tvgId = attributes.match(/tvg-id="([^"]*)"/)?.[1];
      const tvgLogo = attributes.match(/tvg-logo="([^"]*)"/)?.[1];
      const groupTitle = attributes.match(/group-title="([^"]*)"/)?.[1];
      const tvgCountry = attributes.match(/tvg-country="([^"]*)"/)?.[1];
      const tvgLanguage = attributes.match(/tvg-language="([^"]*)"/)?.[1];
      
      // Detect quality from name
      let quality: Channel['quality'] = 'SD';
      const nameLower = channelName.toLowerCase();
      if (nameLower.includes('4k') || nameLower.includes('uhd')) {
        quality = '4K';
      } else if (nameLower.includes('fhd') || nameLower.includes('1080p')) {
        quality = 'FHD';
      } else if (nameLower.includes('hd') || nameLower.includes('720p')) {
        quality = 'HD';
      }
      
      currentChannel = {
        name: channelName,
        logo: tvgLogo,
        group: groupTitle || 'Outros',
        tvgId: tvgId,
        country: tvgCountry,
        language: tvgLanguage,
        quality: quality,
      };
    } else if (line && !line.startsWith('#')) {
      // This is the stream URL
      if (currentChannel.name) {
        const channel: Channel = {
          id: `${playlistId}-${channels.length}`,
          name: currentChannel.name,
          url: line,
          logo: currentChannel.logo,
          group: currentChannel.group || 'Outros',
          tvgId: currentChannel.tvgId,
          country: currentChannel.country,
          language: currentChannel.language,
          quality: currentChannel.quality,
        };
        
        channels.push(channel);
        currentChannel = {};
      }
    }
  }
  
  return channels;
}

export async function fetchPlaylist(url: string): Promise<string> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch playlist: ${response.statusText}`);
    }
    return await response.text();
  } catch (error) {
    console.error('Error fetching playlist:', error);
    throw error;
  }
}

export async function loadPlaylistFromUrl(url: string, playlistId: string): Promise<Channel[]> {
  const content = await fetchPlaylist(url);
  return parseM3U(content, playlistId);
}

export async function loadPlaylistFromFile(file: File, playlistId: string): Promise<Channel[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const content = e.target?.result as string;
        const channels = await parseM3U(content, playlistId);
        resolve(channels);
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsText(file);
  });
}
