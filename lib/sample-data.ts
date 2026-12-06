import { Channel } from './types';

// Sample playlist with public/free Brazilian channels for demonstration
export const sampleChannels: Channel[] = [
  // Canais Abertos
  {
    id: 'sample-1',
    name: 'TV Cultura HD',
    url: 'https://5b33b873179a2.streamlock.net:1443/live/livestream/playlist.m3u8',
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
    name: 'RedeTV!',
    url: 'https://cdn-cdn-iguacu.ciclano.io:1443/cdn-cdn-iguacu/cdn-cdn-iguacu/playlist.m3u8',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/RedeTV%21_logo.svg/200px-RedeTV%21_logo.svg.png',
    group: 'Canais Abertos',
    country: 'BR',
    language: 'Portuguese',
    quality: 'HD',
  },
  {
    id: 'sample-4',
    name: 'TV Senado',
    url: 'https://www12.senado.leg.br/tv/strive/live/tv-senado.m3u8',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/TV_Senado.svg/200px-TV_Senado.svg.png',
    group: 'Notícias',
    country: 'BR',
    language: 'Portuguese',
    quality: 'HD',
  },
  {
    id: 'sample-5',
    name: 'TV Câmara',
    url: 'https://stream3.camara.gov.br/tv1/manifest.m3u8',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/TV_C%C3%A2mara.svg/200px-TV_C%C3%A2mara.svg.png',
    group: 'Notícias',
    country: 'BR',
    language: 'Portuguese',
    quality: 'HD',
  },
  
  // Notícias
  {
    id: 'sample-6',
    name: 'CNN Brasil',
    url: 'https://streaming.cnnbrasil.com.br/5fd6dd9d6fa631e9bce2cd02/5fd6dd9d6fa631e9bce2cd02/playlist.m3u8',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/CNN_Brasil.svg/200px-CNN_Brasil.svg.png',
    group: 'Notícias',
    country: 'BR',
    language: 'Portuguese',
    quality: 'HD',
  },
  {
    id: 'sample-7',
    name: 'BandNews TV',
    url: 'https://stream.ads.ottera.tv/playlist.m3u8?network_id=2704',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/BandNews_TV_logo_2010.svg/200px-BandNews_TV_logo_2010.svg.png',
    group: 'Notícias',
    country: 'BR',
    language: 'Portuguese',
    quality: 'HD',
  },
  {
    id: 'sample-8',
    name: 'RecordNews',
    url: 'https://cdn.jmvstream.com/w/LVW-10842/LVW10842_513N26MDBL/playlist.m3u8',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/RecordNews_logo_2017.svg/200px-RecordNews_logo_2017.svg.png',
    group: 'Notícias',
    country: 'BR',
    language: 'Portuguese',
    quality: 'HD',
  },
  
  // Documentários
  {
    id: 'sample-9',
    name: 'Canal Curta!',
    url: 'https://video01.logicahost.com.br/canalcurta/canalcurta/playlist.m3u8',
    logo: 'https://www.canalcurta.tv.br/img/logo.png',
    group: 'Documentários',
    country: 'BR',
    language: 'Portuguese',
    quality: 'HD',
  },
  {
    id: 'sample-10',
    name: 'TV Escola',
    url: 'https://cdn.jmvstream.com/w/LVW-10234/LVW10234_513N26MDBL/playlist.m3u8',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/TV_Escola_logo.svg/200px-TV_Escola_logo.svg.png',
    group: 'Documentários',
    country: 'BR',
    language: 'Portuguese',
    quality: 'SD',
  },
  
  // Música
  {
    id: 'sample-11',
    name: 'Loading TV',
    url: 'https://stmv1.srvif.com/loadingtv/loadingtv/playlist.m3u8',
    logo: 'https://loadingtv.com.br/logo.png',
    group: 'Música',
    country: 'BR',
    language: 'Portuguese',
    quality: 'SD',
  },
  {
    id: 'sample-12',
    name: 'TV Tropical',
    url: 'https://stmv1.paineltv.net/tvtropical/tvtropical/playlist.m3u8',
    logo: 'https://tvtropical.com.br/logo.png',
    group: 'Música',
    country: 'BR',
    language: 'Portuguese',
    quality: 'SD',
  },
  {
    id: 'sample-13',
    name: 'Gospel Mix',
    url: 'https://stmv1.srvif.com/gospelmixx/gospelmixx/playlist.m3u8',
    logo: 'https://gospelmix.com.br/logo.png',
    group: 'Música',
    country: 'BR',
    language: 'Portuguese',
    quality: 'SD',
  },
  
  // Religiosos
  {
    id: 'sample-14',
    name: 'Rede Gospel',
    url: 'https://cdn.jmvstream.com/w/LVW-9375/LVW9375_6i0wPBCHYc/playlist.m3u8',
    logo: 'https://redegospel.com/logo.png',
    group: 'Religiosos',
    country: 'BR',
    language: 'Portuguese',
    quality: 'SD',
  },
  {
    id: 'sample-15',
    name: 'TV Aparecida',
    url: 'https://cdn.jmvstream.com/w/LVW-9716/LVW9716_HbtQtezcaw/playlist.m3u8',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/TV_Aparecida_logo_2018.svg/200px-TV_Aparecida_logo_2018.svg.png',
    group: 'Religiosos',
    country: 'BR',
    language: 'Portuguese',
    quality: 'HD',
  },
  {
    id: 'sample-16',
    name: 'Canção Nova',
    url: 'https://cdn.jmvstream.com/w/LVW-10842/LVW10842_513N26MDBL/playlist.m3u8',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Can%C3%A7%C3%A3o_Nova.svg/200px-Can%C3%A7%C3%A3o_Nova.svg.png',
    group: 'Religiosos',
    country: 'BR',
    language: 'Portuguese',
    quality: 'HD',
  },
  {
    id: 'sample-17',
    name: 'Rede Vida',
    url: 'https://cvd1.cds.ebtcvd.net/live-redevida/smil:redevida.smil/playlist.m3u8',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Rede_Vida_logo.svg/200px-Rede_Vida_logo.svg.png',
    group: 'Religiosos',
    country: 'BR',
    language: 'Portuguese',
    quality: 'HD',
  },
  
  // Esportes
  {
    id: 'sample-18',
    name: 'All Sports',
    url: 'https://5cf4a2c2512a2.streamlock.net/dgrau/dgrau/playlist.m3u8',
    logo: 'https://allsports.tv/logo.png',
    group: 'Esportes',
    country: 'BR',
    language: 'Portuguese',
    quality: 'HD',
  },
  {
    id: 'sample-19',
    name: 'TV UFPR',
    url: 'https://streaming.ufpr.br/live/tv/playlist.m3u8',
    logo: 'https://www.ufpr.br/portalufpr/wp-content/uploads/2015/09/logo-ufpr.png',
    group: 'Canais Abertos',
    country: 'BR',
    language: 'Portuguese',
    quality: 'SD',
  },
  
  // Regionais
  {
    id: 'sample-20',
    name: 'TV Gazeta Norte',
    url: 'https://stmv1.samcast.com.br/gazeta7231/gazeta7231/playlist.m3u8',
    logo: 'https://tvgazetanorte.com.br/logo.png',
    group: 'Regionais',
    country: 'BR',
    language: 'Portuguese',
    quality: 'SD',
  },
  {
    id: 'sample-21',
    name: 'TV Metrópole',
    url: 'https://cdn.jmvstream.com/w/LVW-10801/LVW10801_513N26MDBL/playlist.m3u8',
    logo: 'https://tvmetropole.com.br/logo.png',
    group: 'Regionais',
    country: 'BR',
    language: 'Portuguese',
    quality: 'HD',
  },
  {
    id: 'sample-22',
    name: 'TV União',
    url: 'https://stmv1.srvstm.com/tvuniao/tvuniao/playlist.m3u8',
    logo: 'https://tvuniao.com.br/logo.png',
    group: 'Regionais',
    country: 'BR',
    language: 'Portuguese',
    quality: 'SD',
  },
  
  // Infantil
  {
    id: 'sample-23',
    name: 'TV Rá Tim Bum',
    url: 'https://streaming.softhost.com.br/8692/8692/playlist.m3u8',
    logo: 'https://www.tvratimbum.com.br/logo.png',
    group: 'Infantil',
    country: 'BR',
    language: 'Portuguese',
    quality: 'SD',
  },
  {
    id: 'sample-24',
    name: 'Loading Kids',
    url: 'https://stmv1.srvif.com/loadingkids/loadingkids/playlist.m3u8',
    logo: 'https://loadingkids.com.br/logo.png',
    group: 'Infantil',
    country: 'BR',
    language: 'Portuguese',
    quality: 'SD',
  },
  
  // Variedades
  {
    id: 'sample-25',
    name: 'TV Minas',
    url: 'https://stmv1.samcast.com.br/tvminas7211/tvminas7211/playlist.m3u8',
    logo: 'https://tvminas.com.br/logo.png',
    group: 'Variedades',
    country: 'BR',
    language: 'Portuguese',
    quality: 'SD',
  },
  {
    id: 'sample-26',
    name: 'Web TV Peruíbe',
    url: 'https://stmv1.srvif.com/peruibe/peruibe/playlist.m3u8',
    logo: 'https://webtvperuibe.com.br/logo.png',
    group: 'Regionais',
    country: 'BR',
    language: 'Portuguese',
    quality: 'SD',
  },
  {
    id: 'sample-27',
    name: 'TV Diário do Sertão',
    url: 'https://stmv1.samcast.com.br/tvdiario5981/tvdiario5981/playlist.m3u8',
    logo: 'https://tvdiariodosertao.com.br/logo.png',
    group: 'Regionais',
    country: 'BR',
    language: 'Portuguese',
    quality: 'SD',
  },
  {
    id: 'sample-28',
    name: 'TV Cidade',
    url: 'https://stmv1.samcast.com.br/tvcidade/tvcidade/playlist.m3u8',
    logo: 'https://tvcidade.com.br/logo.png',
    group: 'Canais Abertos',
    country: 'BR',
    language: 'Portuguese',
    quality: 'SD',
  },
  {
    id: 'sample-29',
    name: 'TV Estância',
    url: 'https://stmv1.srvif.com/tvestancia/tvestancia/playlist.m3u8',
    logo: 'https://tvestancia.com.br/logo.png',
    group: 'Regionais',
    country: 'BR',
    language: 'Portuguese',
    quality: 'SD',
  },
  {
    id: 'sample-30',
    name: 'TV Destak',
    url: 'https://stmv1.paineltv.net/tvdestak/tvdestak/playlist.m3u8',
    logo: 'https://tvdestak.com.br/logo.png',
    group: 'Variedades',
    country: 'BR',
    language: 'Portuguese',
    quality: 'SD',
  },
];

export const samplePlaylistM3U = `#EXTM3U

#EXTINF:-1 tvg-id="tvcultura" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Logo_TV_Cultura.svg/200px-Logo_TV_Cultura.svg.png" group-title="Canais Abertos",TV Cultura HD
https://5b33b873179a2.streamlock.net:1443/live/livestream/playlist.m3u8

#EXTINF:-1 tvg-id="tvbrasil" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/TV_Brasil.svg/200px-TV_Brasil.svg.png" group-title="Canais Abertos",TV Brasil
https://tvbrasil-stream.ebc.com.br/index.m3u8

#EXTINF:-1 tvg-id="redetv" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/RedeTV%21_logo.svg/200px-RedeTV%21_logo.svg.png" group-title="Canais Abertos",RedeTV!
https://cdn-cdn-iguacu.ciclano.io:1443/cdn-cdn-iguacu/cdn-cdn-iguacu/playlist.m3u8

#EXTINF:-1 tvg-id="tvsenado" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/TV_Senado.svg/200px-TV_Senado.svg.png" group-title="Notícias",TV Senado
https://www12.senado.leg.br/tv/strive/live/tv-senado.m3u8

#EXTINF:-1 tvg-id="tvcamara" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/TV_C%C3%A2mara.svg/200px-TV_C%C3%A2mara.svg.png" group-title="Notícias",TV Câmara
https://stream3.camara.gov.br/tv1/manifest.m3u8

#EXTINF:-1 tvg-id="cnnbrasil" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/CNN_Brasil.svg/200px-CNN_Brasil.svg.png" group-title="Notícias",CNN Brasil
https://streaming.cnnbrasil.com.br/5fd6dd9d6fa631e9bce2cd02/5fd6dd9d6fa631e9bce2cd02/playlist.m3u8

#EXTINF:-1 tvg-id="bandnews" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/BandNews_TV_logo_2010.svg/200px-BandNews_TV_logo_2010.svg.png" group-title="Notícias",BandNews TV
https://stream.ads.ottera.tv/playlist.m3u8?network_id=2704

#EXTINF:-1 tvg-id="recordnews" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/RecordNews_logo_2017.svg/200px-RecordNews_logo_2017.svg.png" group-title="Notícias",RecordNews
https://cdn.jmvstream.com/w/LVW-10842/LVW10842_513N26MDBL/playlist.m3u8

#EXTINF:-1 tvg-id="canalcurta" tvg-logo="https://www.canalcurta.tv.br/img/logo.png" group-title="Documentários",Canal Curta!
https://video01.logicahost.com.br/canalcurta/canalcurta/playlist.m3u8

#EXTINF:-1 tvg-id="tvescola" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/TV_Escola_logo.svg/200px-TV_Escola_logo.svg.png" group-title="Documentários",TV Escola
https://cdn.jmvstream.com/w/LVW-10234/LVW10234_513N26MDBL/playlist.m3u8

#EXTINF:-1 tvg-id="loadingtv" tvg-logo="https://loadingtv.com.br/logo.png" group-title="Música",Loading TV
https://stmv1.srvif.com/loadingtv/loadingtv/playlist.m3u8

#EXTINF:-1 tvg-id="tvtropical" tvg-logo="https://tvtropical.com.br/logo.png" group-title="Música",TV Tropical
https://stmv1.paineltv.net/tvtropical/tvtropical/playlist.m3u8

#EXTINF:-1 tvg-id="gospelmix" tvg-logo="https://gospelmix.com.br/logo.png" group-title="Música",Gospel Mix
https://stmv1.srvif.com/gospelmixx/gospelmixx/playlist.m3u8

#EXTINF:-1 tvg-id="redegospel" tvg-logo="https://redegospel.com/logo.png" group-title="Religiosos",Rede Gospel
https://cdn.jmvstream.com/w/LVW-9375/LVW9375_6i0wPBCHYc/playlist.m3u8

#EXTINF:-1 tvg-id="tvaparecida" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/TV_Aparecida_logo_2018.svg/200px-TV_Aparecida_logo_2018.svg.png" group-title="Religiosos",TV Aparecida
https://cdn.jmvstream.com/w/LVW-9716/LVW9716_HbtQtezcaw/playlist.m3u8

#EXTINF:-1 tvg-id="cancaonova" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Can%C3%A7%C3%A3o_Nova.svg/200px-Can%C3%A7%C3%A3o_Nova.svg.png" group-title="Religiosos",Canção Nova
https://cdn.jmvstream.com/w/LVW-10842/LVW10842_513N26MDBL/playlist.m3u8

#EXTINF:-1 tvg-id="redevida" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Rede_Vida_logo.svg/200px-Rede_Vida_logo.svg.png" group-title="Religiosos",Rede Vida
https://cvd1.cds.ebtcvd.net/live-redevida/smil:redevida.smil/playlist.m3u8

#EXTINF:-1 tvg-id="allsports" tvg-logo="https://allsports.tv/logo.png" group-title="Esportes",All Sports
https://5cf4a2c2512a2.streamlock.net/dgrau/dgrau/playlist.m3u8

#EXTINF:-1 tvg-id="tvufpr" tvg-logo="https://www.ufpr.br/portalufpr/wp-content/uploads/2015/09/logo-ufpr.png" group-title="Canais Abertos",TV UFPR
https://streaming.ufpr.br/live/tv/playlist.m3u8

#EXTINF:-1 tvg-id="tvgazetanorte" tvg-logo="https://tvgazetanorte.com.br/logo.png" group-title="Regionais",TV Gazeta Norte
https://stmv1.samcast.com.br/gazeta7231/gazeta7231/playlist.m3u8

#EXTINF:-1 tvg-id="tvmetropole" tvg-logo="https://tvmetropole.com.br/logo.png" group-title="Regionais",TV Metrópole
https://cdn.jmvstream.com/w/LVW-10801/LVW10801_513N26MDBL/playlist.m3u8

#EXTINF:-1 tvg-id="tvuniao" tvg-logo="https://tvuniao.com.br/logo.png" group-title="Regionais",TV União
https://stmv1.srvstm.com/tvuniao/tvuniao/playlist.m3u8

#EXTINF:-1 tvg-id="tvratimbum" tvg-logo="https://www.tvratimbum.com.br/logo.png" group-title="Infantil",TV Rá Tim Bum
https://streaming.softhost.com.br/8692/8692/playlist.m3u8

#EXTINF:-1 tvg-id="loadingkids" tvg-logo="https://loadingkids.com.br/logo.png" group-title="Infantil",Loading Kids
https://stmv1.srvif.com/loadingkids/loadingkids/playlist.m3u8

#EXTINF:-1 tvg-id="tvminas" tvg-logo="https://tvminas.com.br/logo.png" group-title="Variedades",TV Minas
https://stmv1.samcast.com.br/tvminas7211/tvminas7211/playlist.m3u8

#EXTINF:-1 tvg-id="webtvperuibe" tvg-logo="https://webtvperuibe.com.br/logo.png" group-title="Regionais",Web TV Peruíbe
https://stmv1.srvif.com/peruibe/peruibe/playlist.m3u8

#EXTINF:-1 tvg-id="tvdiariodosertao" tvg-logo="https://tvdiariodosertao.com.br/logo.png" group-title="Regionais",TV Diário do Sertão
https://stmv1.samcast.com.br/tvdiario5981/tvdiario5981/playlist.m3u8

#EXTINF:-1 tvg-id="tvcidade" tvg-logo="https://tvcidade.com.br/logo.png" group-title="Canais Abertos",TV Cidade
https://stmv1.samcast.com.br/tvcidade/tvcidade/playlist.m3u8

#EXTINF:-1 tvg-id="tvestancia" tvg-logo="https://tvestancia.com.br/logo.png" group-title="Regionais",TV Estância
https://stmv1.srvif.com/tvestancia/tvestancia/playlist.m3u8

#EXTINF:-1 tvg-id="tvdestak" tvg-logo="https://tvdestak.com.br/logo.png" group-title="Variedades",TV Destak
https://stmv1.paineltv.net/tvdestak/tvdestak/playlist.m3u8
`;
