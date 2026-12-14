import { PlaylistSource } from "./types";

/** Playlists públicas publicadas pelo projeto iptv-org */
export const IPTV_ORG_BASE = "https://iptv-org.github.io/iptv";

export const playlistSources: PlaylistSource[] = [
  {
    id: "br",
    name: "Brasil",
    description: "Canais listados para o Brasil (~380)",
    url: `${IPTV_ORG_BASE}/countries/br.m3u`,
  },
  {
    id: "sports",
    name: "Esportes",
    description: "Categoria Sports do iptv-org",
    url: `${IPTV_ORG_BASE}/categories/sports.m3u`,
  },
  {
    id: "news",
    name: "Notícias",
    description: "Categoria News do iptv-org",
    url: `${IPTV_ORG_BASE}/categories/news.m3u`,
  },
  {
    id: "movies",
    name: "Filmes",
    description: "Categoria Movies do iptv-org",
    url: `${IPTV_ORG_BASE}/categories/movies.m3u`,
  },
  {
    id: "kids",
    name: "Infantil",
    description: "Categoria Kids do iptv-org",
    url: `${IPTV_ORG_BASE}/categories/kids.m3u`,
  },
  {
    id: "music",
    name: "Música",
    description: "Categoria Music do iptv-org",
    url: `${IPTV_ORG_BASE}/categories/music.m3u`,
  },
  {
    id: "documentary",
    name: "Documentários",
    description: "Categoria Documentary do iptv-org",
    url: `${IPTV_ORG_BASE}/categories/documentary.m3u`,
  },
  {
    id: "entertainment",
    name: "Entretenimento",
    description: "Categoria Entertainment do iptv-org",
    url: `${IPTV_ORG_BASE}/categories/entertainment.m3u`,
  },
  {
    id: "all",
    name: "Todos (mundo)",
    description: "Playlist completa do iptv-org (muito grande)",
    url: `${IPTV_ORG_BASE}/index.m3u`,
  },
];

export function getSourceById(id: string): PlaylistSource {
  return playlistSources.find((s) => s.id === id) ?? playlistSources[0];
}
