import { Channel } from './types';

// Sample playlist with public/free Brazilian channels for demonstration
export const sampleChannels: Channel[] = [
  {
    id: 'sample-1',
    name: 'TV Cultura HD',
    url: 'https://player.twitch.tv/?channel=tvcultura&parent=localhost',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Logo_TV_Cultura.svg/200px-Logo_TV_Cultura.svg.png',
    group: 'Canais Abertos',
    country: 'BR',
    language: 'Portuguese',
    quality: 'HD',
  },
  {
    id: 'sample-2',
    name: 'TV Brasil',
    url: 'https://tvbrasil-stream.ebc.com.br/index.m3u8',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/TV_Brasil.svg/200px-TV_Brasil.svg.png',
    group: 'Canais Abertos',
    country: 'BR',
    language: 'Portuguese',
    quality: 'HD',
  },
  {
    id: 'sample-3',
    name: 'Canal Curta!',
    url: 'https://video01.logicahost.com.br/canalcurta/canalcurta/playlist.m3u8',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZvr-XVvJbPvVQxqPJfLDZ7PYLYvVJYvJ2VQ&s',
    group: 'Documentários',
    country: 'BR',
    language: 'Portuguese',
    quality: 'HD',
  },
  {
    id: 'sample-4',
    name: 'Rede Gospel',
    url: 'https://cdn.jmvstream.com/w/LVW-9375/LVW9375_6i0wPBCHYc/playlist.m3u8',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTH_XvLvQvv3lFJJBJYv3JYvJ2VQ&s',
    group: 'Religiosos',
    country: 'BR',
    language: 'Portuguese',
    quality: 'SD',
  },
  {
    id: 'sample-5',
    name: 'Loading TV',
    url: 'https://stmv1.srvif.com/loadingtv/loadingtv/playlist.m3u8',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZvr-XVvJbPvVQxqPJfLDZ7PYLYvVJYvJ2VQ&s',
    group: 'Música',
    country: 'BR',
    language: 'Portuguese',
    quality: 'SD',
  },
];

export const samplePlaylistM3U = `#EXTM3U

#EXTINF:-1 tvg-id="tvcultura" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Logo_TV_Cultura.svg/200px-Logo_TV_Cultura.svg.png" group-title="Canais Abertos",TV Cultura HD
https://player.twitch.tv/?channel=tvcultura&parent=localhost

#EXTINF:-1 tvg-id="tvbrasil" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/TV_Brasil.svg/200px-TV_Brasil.svg.png" group-title="Canais Abertos",TV Brasil
https://tvbrasil-stream.ebc.com.br/index.m3u8

#EXTINF:-1 tvg-id="canalcurta" tvg-logo="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZvr-XVvJbPvVQxqPJfLDZ7PYLYvVJYvJ2VQ&s" group-title="Documentários",Canal Curta!
https://video01.logicahost.com.br/canalcurta/canalcurta/playlist.m3u8

#EXTINF:-1 tvg-id="redegospel" tvg-logo="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTH_XvLvQvv3lFJJBJYv3JYvJ2VQ&s" group-title="Religiosos",Rede Gospel
https://cdn.jmvstream.com/w/LVW-9375/LVW9375_6i0wPBCHYc/playlist.m3u8

#EXTINF:-1 tvg-id="loadingtv" tvg-logo="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZvr-XVvJbPvVQxqPJfLDZ7PYLYvVJYvJ2VQ&s" group-title="Música",Loading TV
https://stmv1.srvif.com/loadingtv/loadingtv/playlist.m3u8
`;
