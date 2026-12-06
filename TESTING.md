# 🧪 Testing Guide - IPTV Player Brasil

Guia completo para testar todas as funcionalidades do IPTV Player.

## 🎯 Test Checklist

### ✅ Interface e Navegação

- [ ] **Página inicial carrega** sem erros
- [ ] **Sidebar** abre e fecha corretamente
  - Desktop: Sidebar sempre visível
  - Mobile: Sidebar com overlay
- [ ] **Logo e título** aparecem no topo
- [ ] **Contador de canais** mostra o número correto

### ✅ Categorias

- [ ] **Todas as categorias** são visíveis na sidebar
  - Todos
  - Esportes
  - Notícias
  - Filmes
  - Séries
  - Infantil
  - Documentários
  - Música
  - Variedades
- [ ] **Clicar em categoria** filtra os canais corretamente
- [ ] **Badge de contagem** mostra número de canais por categoria
- [ ] **Categoria ativa** está destacada

### ✅ Busca

- [ ] **Campo de busca** está visível
- [ ] **Buscar por nome** do canal funciona
- [ ] **Buscar por grupo** funciona
- [ ] **Botão X** limpa a busca
- [ ] **Resultados** atualizam em tempo real
- [ ] **Sem resultados** mostra mensagem apropriada

### ✅ Adicionar Playlist (CRÍTICO - BUG CORRIGIDO)

- [ ] **Botão "Adicionar Playlist"** está visível
- [ ] **Clicar no botão** abre o modal
- [ ] **Modal** exibe corretamente
- [ ] **Tabs** (URL e Arquivo) funcionam
- [ ] **Fechar modal** funciona (X ou fora do modal)

#### Tab URL
- [ ] **Campo Nome** aceita texto
- [ ] **Campo URL** aceita URL
- [ ] **Botão adicionar** fica desabilitado sem dados
- [ ] **Botão adicionar** fica habilitado com dados
- [ ] **Loading state** aparece durante carregamento
- [ ] **Sucesso** fecha modal e adiciona playlist
- [ ] **Erro** exibe mensagem de erro

#### Tab Arquivo
- [ ] **Campo Nome** aceita texto
- [ ] **Input de arquivo** abre seletor
- [ ] **Aceita** apenas .m3u e .m3u8
- [ ] **Carrega** arquivo corretamente
- [ ] **Exibe** canais após carregar

### ✅ Grid de Canais

- [ ] **Cards de canais** aparecem em grid responsivo
  - 1 coluna: mobile
  - 2 colunas: small tablet
  - 3 colunas: tablet
  - 4 colunas: desktop
  - 5 colunas: large desktop
- [ ] **Logo do canal** aparece (se disponível)
- [ ] **Nome do canal** está visível
- [ ] **Grupo do canal** está visível
- [ ] **Badge de qualidade** aparece quando disponível (SD/HD/FHD/4K)
- [ ] **Hover** destaca o card
- [ ] **Ícone de Play** aparece no hover

### ✅ Favoritos

- [ ] **Botão de coração** está visível em cada card
- [ ] **Clicar no coração** adiciona/remove favorito
- [ ] **Coração preenchido** indica favorito
- [ ] **Favoritos persistem** após reload
- [ ] **Página de Favoritos** acessível na sidebar
- [ ] **Favoritos** aparecem na página dedicada
- [ ] **Remover favorito** funciona na página de favoritos

### ✅ Player de Vídeo

- [ ] **Clicar em canal** abre página do player
- [ ] **Player** carrega o vídeo
- [ ] **Autoplay** funciona (se habilitado nas configs)
- [ ] **Loading spinner** aparece durante carregamento
- [ ] **Controles** aparecem no hover
- [ ] **Controles** desaparecem após 3 segundos de inatividade

#### Controles do Player
- [ ] **Play/Pause** funciona
- [ ] **Controle de volume** funciona
- [ ] **Mute/Unmute** funciona
- [ ] **Fullscreen** funciona
- [ ] **Exit fullscreen** funciona
- [ ] **Informações do canal** aparecem no topo
- [ ] **Logo do canal** aparece (se disponível)
- [ ] **Badge de qualidade** aparece

#### Tratamento de Erros
- [ ] **Erro de rede** exibe mensagem
- [ ] **Erro de mídia** tenta recuperar
- [ ] **Botão "Tentar Novamente"** funciona
- [ ] **Stream offline** exibe mensagem apropriada

### ✅ Configurações

- [ ] **Página de configurações** acessível na sidebar
- [ ] **Voltar** retorna à página inicial

#### Player Settings
- [ ] **Autoplay** toggle funciona
- [ ] **Autoplay** persiste configuração
- [ ] **Picture-in-Picture** toggle funciona
- [ ] **Volume padrão** slider funciona
- [ ] **Volume** persiste configuração
- [ ] **Qualidade** select funciona (Auto/Alta/Média/Baixa)

#### Playlists
- [ ] **Lista de playlists** aparecem
- [ ] **Nome da playlist** está visível
- [ ] **Contagem de canais** está correta
- [ ] **Badge "Ativa"** aparece na playlist ativa
- [ ] **Botão de deletar** funciona
- [ ] **Confirmação** aparece antes de deletar
- [ ] **Deletar playlist** remove ela

#### Dados e Privacidade
- [ ] **Limpar histórico** funciona
- [ ] **Confirmação** aparece antes de limpar
- [ ] **Histórico** é removido após confirmação

#### Sobre
- [ ] **Versão** está correta (1.0.0)
- [ ] **Plataforma** mostra "Web"
- [ ] **Descrição** está visível

### ✅ Responsividade

#### Mobile (<768px)
- [ ] **Sidebar** fecha por padrão
- [ ] **Botão de menu** abre sidebar
- [ ] **Overlay** fecha sidebar
- [ ] **Grid** mostra 1-2 colunas
- [ ] **Player** funciona em mobile
- [ ] **Controles** são touch-friendly

#### Tablet (768px-1024px)
- [ ] **Sidebar** sempre visível
- [ ] **Grid** mostra 3 colunas
- [ ] **Layout** se adapta corretamente

#### Desktop (>1024px)
- [ ] **Sidebar** sempre visível
- [ ] **Grid** mostra 4-5 colunas
- [ ] **Hover effects** funcionam
- [ ] **Layout** utiliza espaço completo

### ✅ Performance

- [ ] **Primeira carga** é rápida (<3s)
- [ ] **Navegação** é fluida
- [ ] **Scroll** é suave
- [ ] **Sem lag** ao filtrar/buscar
- [ ] **Player** não trava outras funcionalidades
- [ ] **Memória** não aumenta descontroladamente

### ✅ Persistência de Dados

- [ ] **Playlists** persistem após reload
- [ ] **Favoritos** persistem após reload
- [ ] **Configurações** persistem após reload
- [ ] **Categoria selecionada** persiste após reload
- [ ] **Busca** é resetada após reload

### ✅ Acessibilidade

- [ ] **Navegação por teclado** funciona
- [ ] **Tab order** é lógica
- [ ] **Focus states** são visíveis
- [ ] **Aria labels** estão presentes
- [ ] **Cores** têm contraste adequado
- [ ] **Texto** é legível

### ✅ Compatibilidade de Navegadores

#### Chrome/Edge
- [ ] Todas as funcionalidades funcionam
- [ ] HLS.js funciona corretamente

#### Firefox
- [ ] Todas as funcionalidades funcionam
- [ ] HLS.js funciona corretamente

#### Safari
- [ ] Todas as funcionalidades funcionam
- [ ] HLS nativo funciona

#### Mobile Browsers
- [ ] Chrome Mobile funciona
- [ ] Safari Mobile funciona
- [ ] Samsung Internet funciona

## 🐛 Bug Reports

Se encontrar bugs durante os testes, documente:

```markdown
### Bug: [Título descritivo]
**Prioridade**: Alta/Média/Baixa
**Encontrado em**: [Navegador] [Versão] [OS]

**Passos para reproduzir**:
1. Passo 1
2. Passo 2
3. Passo 3

**Resultado esperado**:
O que deveria acontecer

**Resultado atual**:
O que está acontecendo

**Screenshots/Console logs**:
[Cole aqui]
```

## ✅ Testing Checklist Summary

### Critical (Must Pass)
- [x] Buttons work (DialogTrigger fix applied)
- [ ] Modal opens
- [ ] Can add playlists
- [ ] Player works
- [ ] Basic navigation

### Important (Should Pass)
- [ ] Favorites work
- [ ] Search works
- [ ] Categories work
- [ ] Settings persist
- [ ] Responsive layout

### Nice to Have (Good to Pass)
- [ ] Smooth animations
- [ ] Error handling
- [ ] Performance optimizations
- [ ] Accessibility features

## 🎯 Automated Testing (Future)

Para adicionar testes automatizados no futuro:

```bash
# Jest + React Testing Library
npm install --save-dev jest @testing-library/react @testing-library/jest-dom

# Playwright para E2E
npm install --save-dev @playwright/test
```

## 📝 Notes

- **Bug corrigido**: DialogTrigger agora usa o padrão `render` correto do Base UI
- **Testado em**: Next.js 16.5.0, React 19.3.1
- **Última atualização**: Dec 6, 2026
