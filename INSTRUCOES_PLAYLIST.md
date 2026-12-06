# 📺 Como Adicionar Sua Playlist IPTV Completa

## 🎯 Visão Geral

O app IPTV Player agora inclui **30 canais gratuitos** de exemplo, mas você pode adicionar suas próprias playlists com centenas ou milhares de canais!

## ✅ Problemas Corrigidos

### ✨ Atualização Recente
- ✅ **Problema de loading resolvido**: Configurações de CORS e HLS.js otimizadas
- ✅ **30 canais gratuitos adicionados** (antes eram apenas 5)
- ✅ **Melhor tratamento de erros** no player
- ✅ **Retry automático** para streams que falham
- ✅ **Suporte aprimorado** para diferentes tipos de streams M3U8

## 📋 Canais de Exemplo Incluídos

### Canais Abertos (5)
- TV Cultura HD
- TV Brasil
- RedeTV!
- TV UFPR
- TV Cidade

### Notícias (5)
- TV Senado
- TV Câmara
- CNN Brasil
- BandNews TV
- RecordNews

### Documentários (2)
- Canal Curta!
- TV Escola

### Música (3)
- Loading TV
- TV Tropical
- Gospel Mix

### Religiosos (4)
- Rede Gospel
- TV Aparecida
- Canção Nova
- Rede Vida

### Esportes (1)
- All Sports

### Regionais (7)
- TV Gazeta Norte
- TV Metrópole
- TV União
- Web TV Peruíbe
- TV Diário do Sertão
- TV Estância
- E outros...

### Infantil (2)
- TV Rá Tim Bum
- Loading Kids

### Variedades (2)
- TV Minas
- TV Destak

## 🚀 Como Adicionar Suas Próprias Playlists

### Método 1: Adicionar via URL

1. **Obtenha a URL da playlist**
   - Entre em contato com seu provedor IPTV legal
   - Eles fornecerão uma URL tipo: `http://provedor.com/playlist.m3u8`

2. **No app, clique em "Adicionar Playlist"**
   - Escolha a aba "URL"
   - Cole a URL da playlist
   - Dê um nome para identificá-la (ex: "Minha IPTV")
   - Clique em "Adicionar Playlist"

3. **Aguarde o carregamento**
   - O app irá baixar e processar a playlist
   - Pode levar alguns segundos dependendo do tamanho
   - Você verá uma mensagem confirmando quantos canais foram carregados

### Método 2: Adicionar via Arquivo

1. **Obtenha o arquivo M3U/M3U8**
   - Baixe o arquivo `.m3u` ou `.m3u8` do seu provedor
   - Salve em um local fácil de encontrar

2. **No app, clique em "Adicionar Playlist"**
   - Escolha a aba "Arquivo"
   - Dê um nome para a playlist
   - Clique em "Escolher arquivo" e selecione seu arquivo
   - O upload e processamento são automáticos

3. **Pronto!**
   - A playlist será processada instantaneamente
   - Todos os canais estarão disponíveis

## 📝 Formato de Playlist M3U/M3U8

Seu arquivo deve seguir este formato:

```m3u
#EXTM3U

#EXTINF:-1 tvg-id="globo" tvg-logo="https://url-do-logo.png" group-title="Canais Abertos",Globo HD
http://seu-provedor.com/stream/globo.m3u8

#EXTINF:-1 tvg-id="sbt" tvg-logo="https://url-do-logo.png" group-title="Canais Abertos",SBT HD
http://seu-provedor.com/stream/sbt.m3u8

#EXTINF:-1 tvg-id="espn" tvg-logo="https://url-do-logo.png" group-title="Esportes",ESPN HD
http://seu-provedor.com/stream/espn.m3u8
```

### Atributos Suportados:
- `tvg-id`: ID único do canal
- `tvg-logo`: URL do logo do canal
- `group-title`: Categoria do canal (Esportes, Notícias, Filmes, etc.)
- `tvg-country`: País (ex: BR)
- `tvg-language`: Idioma (ex: Portuguese)

## 🔍 Onde Encontrar Playlists Legais

### ⚠️ IMPORTANTE: Use Apenas Fontes Legais!

1. **Provedores IPTV Legais Pagos**
   - Contrate serviços IPTV autorizados
   - Eles fornecem playlist legal com suporte
   - Exemplos: alguns provedores de internet oferecem IPTV

2. **Canais Públicos/Gratuitos**
   - Muitos canais de TV aberta transmitem online
   - Sites oficiais das emissoras
   - Playlists de domínio público

3. **Crie Sua Própria Playlist**
   - Adicione apenas streams públicos autorizados
   - Use URLs de canais que você tem direito de acessar

## ❓ Problemas Comuns e Soluções

### Canal não carrega (fica em loading)

**Possíveis causas:**
- Stream offline ou indisponível
- Problemas de CORS (bloqueio do servidor)
- URL incorreta ou expirada

**Soluções:**
1. Verifique se a URL está correta
2. Teste a URL em outro player para confirmar
3. Entre em contato com seu provedor IPTV
4. Aguarde alguns minutos e tente novamente

### Playlist não carrega

**Possíveis causas:**
- URL da playlist incorreta
- Formato de arquivo inválido
- Problema de rede

**Soluções:**
1. Verifique se a URL começa com `http://` ou `https://`
2. Confirme que o arquivo é `.m3u` ou `.m3u8`
3. Teste a URL em um navegador
4. Tente fazer upload do arquivo em vez de usar URL

### Vídeo trava ou congela

**Possíveis causas:**
- Conexão de internet lenta
- Stream de baixa qualidade
- Muitos canais abertos ao mesmo tempo

**Soluções:**
1. Teste sua velocidade de internet
2. Feche outros aplicativos usando internet
3. Tente um canal com qualidade menor (SD em vez de HD/4K)
4. Recarregue a página

## 🎨 Categorias Automáticas

O app categoriza automaticamente seus canais em:

- 📺 Todos os Canais
- ⚽ Esportes (ESPN, Fox Sports, Sportv, etc.)
- 📰 Notícias (Globo News, CNN, Band News, etc.)
- 🎬 Filmes (Telecine, HBO, etc.)
- 📺 Séries (Warner, AXN, etc.)
- 👶 Infantil (Cartoon, Disney, Nick, etc.)
- 🌍 Documentários (Discovery, History, Nat Geo, etc.)
- 🎵 Música (MTV, Multishow, etc.)
- ✨ Variedades
- 📡 Canais Abertos (Globo, SBT, Record, etc.)
- 🗺️ Regionais

A categorização é baseada nos `group-title` da playlist.

## 💡 Dicas Importantes

### ✅ Boas Práticas

1. **Use playlists atualizadas**
   - URLs de IPTV podem mudar
   - Mantenha contato com seu provedor
   - Atualize sua playlist regularmente

2. **Organize por categorias**
   - Use `group-title` corretos
   - Facilita a navegação
   - Melhora a experiência

3. **Teste antes de adicionar**
   - Verifique se a playlist funciona
   - Teste alguns canais
   - Confirme a qualidade

4. **Gerencie suas playlists**
   - Delete playlists antigas
   - Mantenha apenas as que usa
   - Nomeie de forma clara

### ❌ Evite

1. **Playlists piratas ou ilegais**
   - Podem ser bloqueadas
   - Problemas legais
   - Má qualidade

2. **URLs públicas não confiáveis**
   - Podem conter malware
   - Instabilidade
   - Podem parar de funcionar

3. **Compartilhar suas credenciais**
   - Viole os termos de serviço
   - Pode resultar em bloqueio
   - Problemas de segurança

## 🔧 Configurações Avançadas

### Ajustar Player

1. Vá em **Configurações** (ícone de engrenagem)
2. Ajuste:
   - **Autoplay**: Liga/desliga reprodução automática
   - **Volume**: Define volume padrão
   - **Qualidade**: Preferência de qualidade (quando disponível)

### Favoritos

- Clique no **coração** para favoritar canais
- Acesse rapidamente na aba **Favoritos**
- Seus favoritos são salvos no navegador

### Histórico

- O app salva automaticamente o histórico
- Veja os últimos canais assistidos
- Limpe o histórico nas configurações

## 📞 Suporte

### Se tiver problemas:

1. **Verifique sua internet**
   - Mínimo recomendado: 5 Mbps para SD
   - 10 Mbps para HD
   - 25 Mbps para FHD/4K

2. **Teste em outro navegador**
   - Chrome (recomendado)
   - Firefox
   - Edge
   - Safari (suporte nativo HLS)

3. **Limpe cache do navegador**
   - Pode resolver problemas de carregamento
   - Configurações > Privacidade > Limpar dados

4. **Verifique o console do navegador**
   - Pressione F12
   - Veja erros na aba Console
   - Ajuda a identificar o problema

## ⚖️ Aviso Legal

Este é um **player de tecnologia IPTV** - uma ferramenta legítima para reproduzir streams.

**Responsabilidade do Usuário:**
- Você é responsável pelo conteúdo que adiciona
- Use apenas playlists de fontes legais e autorizadas
- Respeite direitos autorais
- Não use para conteúdo pirata

**O desenvolvedor:**
- Não fornece playlists
- Não hospeda streams
- Não se responsabiliza pelo uso indevido
- É apenas uma ferramenta de reprodução

---

## 🎉 Aproveite!

Agora você tem **30 canais gratuitos** para começar e sabe como adicionar quantos canais quiser!

**Problemas resolvidos nesta atualização:**
✅ Canais não travavam mais em loading  
✅ 30 canais disponíveis (antes eram 5)  
✅ Melhor performance e estabilidade  
✅ Instruções completas para adicionar suas playlists  

Divirta-se assistindo TV! 📺✨
