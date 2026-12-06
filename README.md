# 📺 IPTV Player Brasil

Player IPTV moderno e funcional com interface bonita, categorização automática de canais, favoritos, e suporte completo a playlists M3U/M3U8.

## 🆕 Novidades (Última Atualização)

- ✅ **30 canais gratuitos** incluídos (Cultura, Brasil, Senado, Câmara, CNN Brasil, BandNews, RecordNews, Canal Curta, e muito mais!)
- ✅ **Correções de CORS**: Streams externos agora carregam corretamente
- ✅ **HLS.js otimizado**: Melhor reprodução e retry automático
- ✅ **Tratamento de erros aprimorado**: Mensagens claras quando algo dá errado
- ✅ **Instruções completas**: Veja `INSTRUCOES_PLAYLIST.md` para adicionar suas playlists

## ✨ Funcionalidades

### 🎯 Principais
- **Reprodução HLS/M3U8**: Player de vídeo robusto com HLS.js
- **Playlists M3U/M3U8**: Adicione via URL ou arquivo
- **Categorias Automáticas**: Esportes, Notícias, Filmes, Séries, Infantil, etc.
- **Sistema de Favoritos**: Salve seus canais preferidos
- **Busca Inteligente**: Encontre canais por nome ou categoria
- **Interface Responsiva**: Funciona em desktop, tablet e mobile
- **Tema Moderno**: UI limpa e profissional com Tailwind CSS

### 🎮 Player de Vídeo
- Controles completos (play, pause, volume, fullscreen)
- Detecção automática de qualidade (SD/HD/FHD/4K)
- Retry automático em caso de erro
- Informações do canal em overlay
- Canais relacionados

### 📱 Interface
- Sidebar com categorias organizadas
- Grid de canais com logos
- Badges de qualidade (SD/HD/FHD/4K)
- Sistema de favoritos com ícone de coração
- Página de configurações completa
- Auto-hide de controles no player

### 💾 Armazenamento Local
- Favoritos persistentes
- Histórico de visualização
- Configurações do player
- Múltiplas playlists

## 🚀 Como Usar

### Instalação

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev
```

Acesse: `http://localhost:3000`

### Adicionar Playlists

1. Clique em "Adicionar Playlist" na página inicial
2. Escolha entre URL ou Arquivo:
   - **URL**: Cole o link da playlist M3U/M3U8
   - **Arquivo**: Faça upload do arquivo .m3u ou .m3u8
3. Dê um nome para a playlist
4. Clique em "Adicionar Playlist"

### Assistir Canais

1. Navegue pelas categorias na sidebar
2. Use a busca para encontrar canais específicos
3. Clique no card do canal para assistir
4. Clique no coração para favoritar

## 📁 Estrutura do Projeto

```
├── app/                      # Páginas Next.js
│   ├── page.tsx             # Home com grid de canais
│   ├── player/[id]/         # Player de canal
│   ├── favorites/           # Favoritos
│   └── settings/            # Configurações
├── components/              # Componentes React
│   ├── ui/                  # shadcn/ui components
│   ├── VideoPlayer.tsx      # Player HLS
│   ├── ChannelCard.tsx      # Card de canal
│   ├── ChannelGrid.tsx      # Grade de canais
│   ├── Sidebar.tsx          # Menu lateral
│   ├── SearchBar.tsx        # Busca
│   └── PlaylistManager.tsx  # Gerenciador de playlists
├── lib/                     # Lógica e utilitários
│   ├── types.ts            # TypeScript types
│   ├── store.ts            # Zustand store
│   ├── categories.ts       # Categorias
│   ├── playlist-parser.ts  # Parser M3U/M3U8
│   ├── storage.ts          # LocalStorage
│   └── sample-data.ts      # Dados exemplo
└── public/                  # Assets estáticos
```

## 🛠️ Tecnologias

- **Next.js 15**: Framework React
- **TypeScript**: Tipagem estática
- **Tailwind CSS**: Estilização
- **shadcn/ui**: Componentes UI
- **HLS.js**: Reprodução de streams HLS
- **Zustand**: Gerenciamento de estado
- **Lucide React**: Ícones

## 🎨 Categorias Disponíveis

- 📺 Todos
- ⚽ Esportes
- 📰 Notícias
- 🎬 Filmes
- 📺 Séries
- 👶 Infantil
- 🌍 Documentários
- 🎵 Música
- ✨ Variedades
- 📡 Canais Abertos
- 🗺️ Regionais

## ⚠️ Nota Legal

Este é um **player de tecnologia IPTV** (a ferramenta em si é totalmente legal). Para usar:

- Adicione playlists de **provedores IPTV legais** que você contratou
- Use **streams públicos autorizados**
- Respeite os **direitos autorais**

O aplicativo inclui **30 canais públicos brasileiros** como exemplo demonstrativo.

## 📖 Instruções Detalhadas

Para adicionar suas próprias playlists com centenas ou milhares de canais, consulte o arquivo **`INSTRUCOES_PLAYLIST.md`** incluído no projeto.

## 🔧 Configurações

Acesse a página de configurações para:

- Ativar/desativar reprodução automática
- Ajustar volume padrão
- Configurar qualidade de stream
- Gerenciar playlists
- Limpar histórico

## 📱 Responsividade

- **Desktop**: Layout completo com sidebar
- **Tablet**: Grid adaptado
- **Mobile**: Sidebar colapsável, layout otimizado

## 🚀 Build para Produção

```bash
# Build
npm run build

# Iniciar em produção
npm start
```

## 📝 Formato M3U Suportado

```
#EXTM3U
#EXTINF:-1 tvg-id="canal" tvg-logo="url-logo" group-title="Categoria",Nome do Canal
http://url-do-stream.m3u8
```

## 🎯 Próximas Funcionalidades

- [ ] EPG (Guia de Programação)
- [ ] Multi-view (assistir 2-4 canais simultaneamente)
- [ ] Chromecast/AirPlay
- [ ] Download offline
- [ ] Controle parental
- [ ] Legendas (SRT/VTT)
- [ ] Recomendações personalizadas

## 📄 Licença

MIT

---

Desenvolvido com ❤️ para a comunidade brasileira de IPTV
