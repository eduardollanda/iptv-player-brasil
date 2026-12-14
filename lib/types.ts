export interface Channel {
  id: string;
  name: string;
  url: string;
  logo?: string;
  group: string;
  tvgId?: string;
  referrer?: string;
}

export interface PlaylistSource {
  id: string;
  name: string;
  description: string;
  url: string;
}
