# IPTV-Org Player

Player web para as playlists públicas do projeto [iptv-org/iptv](https://github.com/iptv-org/iptv).

## Como funciona

O repositório `iptv-org/iptv` **não é um app**: ele publica listas M3U de streams públicos. Este player:

1. Baixa a playlist escolhida (Brasil, Esportes, Notícias, etc.)
2. Lista e filtra os canais
3. Reproduz via HLS, com proxy local para reduzir problemas de CORS

Playlists usadas (exemplos):

- Brasil: `https://iptv-org.github.io/iptv/countries/br.m3u`
- Esportes: `https://iptv-org.github.io/iptv/categories/sports.m3u`
- Completa: `https://iptv-org.github.io/iptv/index.m3u`

## Rodar local

```bash
npm install
npm run dev
```

Abra `http://localhost:3000` (ou a porta que o Next indicar).

## Produção

```bash
npm run build
npm start
```

## Observações

- Streams públicos podem ficar offline sem aviso
- Alguns canais pedem referrer ou têm geo-bloqueio
- O conteúdo vem do iptv-org; este app só consome as playlists
