import { Category } from './types';

export const categories: Category[] = [
  {
    id: 'all',
    name: 'Todos',
    icon: '📺',
    keywords: [],
    color: 'bg-slate-500',
  },
  {
    id: 'sports',
    name: 'Esportes',
    icon: '⚽',
    keywords: [
      'sport', 'espn', 'fox sports', 'premiere', 'combate',
      'futebol', 'football', 'soccer', 'nba', 'nfl', 'tennis',
      'basquete', 'volei', 'formula', 'f1', 'racing', 'golf',
      'boxing', 'mma', 'ufc', 'fight', 'luta'
    ],
    color: 'bg-green-500',
  },
  {
    id: 'news',
    name: 'Notícias',
    icon: '📰',
    keywords: [
      'news', 'notícias', 'globonews', 'cnn', 'band news',
      'record news', 'jovem pan', 'reuters', 'bbc',
      'jornalismo', 'telejornal'
    ],
    color: 'bg-red-500',
  },
  {
    id: 'movies',
    name: 'Filmes',
    icon: '🎬',
    keywords: [
      'movie', 'filme', 'cinema', 'hbo', 'cinemax', 'max',
      'telecine', 'megapix', 'space', 'tnt', 'fx',
      'paramount', 'universal', 'sony', 'warner'
    ],
    color: 'bg-purple-500',
  },
  {
    id: 'series',
    name: 'Séries',
    icon: '📺',
    keywords: [
      'série', 'series', 'axn', 'warner', 'universal',
      'fox', 'studio universal', 'syfy', 'amc'
    ],
    color: 'bg-blue-500',
  },
  {
    id: 'kids',
    name: 'Infantil',
    icon: '👶',
    keywords: [
      'kids', 'infantil', 'cartoon', 'disney', 'nickelodeon',
      'nick', 'discovery kids', 'gloob', 'baby', 'junior',
      'children', 'criança', 'desenho'
    ],
    color: 'bg-yellow-500',
  },
  {
    id: 'docs',
    name: 'Documentários',
    icon: '🌍',
    keywords: [
      'discovery', 'national geographic', 'nat geo', 'history',
      'história', 'documentário', 'documentary', 'animal',
      'nature', 'natureza', 'ciência', 'science'
    ],
    color: 'bg-teal-500',
  },
  {
    id: 'music',
    name: 'Música',
    icon: '🎵',
    keywords: [
      'music', 'música', 'mtv', 'multishow', 'bis', 'vevo',
      'vh1', 'concert', 'show', 'radio', 'rádio'
    ],
    color: 'bg-pink-500',
  },
  {
    id: 'entertainment',
    name: 'Variedades',
    icon: '✨',
    keywords: [
      'gnt', 'e!', 'tlc', 'lifetime', 'food network',
      'hgtv', 'reality', 'entertainment', 'entretenimento',
      'variedades', 'estilo', 'lifestyle'
    ],
    color: 'bg-orange-500',
  },
  {
    id: 'open',
    name: 'Canais Abertos',
    icon: '📡',
    keywords: [
      'globo', 'sbt', 'record', 'band', 'redetv',
      'tv cultura', 'tv brasil', 'rede vida', 'gazeta',
      'aberto', 'open', 'free'
    ],
    color: 'bg-indigo-500',
  },
  {
    id: 'regional',
    name: 'Regionais',
    icon: '🗺️',
    keywords: [
      'regional', 'local', 'tv', 'rede', 'afiliada',
      'cidade', 'estado', 'municipal'
    ],
    color: 'bg-cyan-500',
  },
];

export function getCategoryForChannel(channelName: string, channelGroup?: string): Category {
  const searchText = `${channelName} ${channelGroup || ''}`.toLowerCase();
  
  for (const category of categories.slice(1)) { // Skip 'all' category
    for (const keyword of category.keywords) {
      if (searchText.includes(keyword.toLowerCase())) {
        return category;
      }
    }
  }
  
  return categories[0]; // Default to 'all'
}
