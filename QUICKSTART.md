# 🚀 Quick Start - IPTV Player Brasil

Guia rápido para colocar seu IPTV Player no ar em produção.

## ⚡ Resumo de 3 Passos

1. **Criar repositório no GitHub** (2 minutos)
2. **Push do código** (1 minuto)
3. **Deploy no Railway** (5 minutos)

**Tempo total**: ~8 minutos ⏱️

---

## 📋 Pré-requisitos Rápidos

- [ ] Conta no [GitHub](https://github.com/signup) (gratuita)
- [ ] Conta no [Railway](https://railway.app) (gratuita, $5 de crédito/mês)
- [ ] Git instalado (já está se você está vendo isso! ✅)

---

## 🎯 Passo 1: Criar Repositório GitHub

### Método A: Interface Web (Mais Fácil) ⭐

1. Abra: https://github.com/new
2. Preencha:
   ```
   Nome: iptv-player-brasil
   Descrição: IPTV Player moderno com suporte a M3U/M3U8
   Visibilidade: ✅ Public
   ```
3. **NÃO marque** "Initialize with README" ⚠️
4. Clique: **Create repository**
5. Copie a URL que aparece (ex: `https://github.com/eduardollanda/iptv-player-brasil.git`)

### Método B: Linha de Comando (Mais Rápido)

```bash
# Se você tem gh CLI instalado e autenticado
gh repo create iptv-player-brasil --public --description "IPTV Player moderno com suporte a M3U/M3U8"
```

---

## 📤 Passo 2: Push para GitHub

### Opção 1: Usando o Script Automatizado ⚡

```bash
# Substitua pela URL do SEU repositório
./setup-github.sh https://github.com/eduardollanda/iptv-player-brasil.git
```

### Opção 2: Manual

```bash
# Adicionar GitHub como remote
git remote add github https://github.com/eduardollanda/iptv-player-brasil.git

# Push do código
git push -u github main
```

**Importante**: Se pedir autenticação:
- Use um [Personal Access Token](https://github.com/settings/tokens)
- Ou configure [SSH keys](https://docs.github.com/en/authentication/connecting-to-github-with-ssh)

---

## 🚂 Passo 3: Deploy no Railway

### 3.1. Conectar Railway ao GitHub

1. Acesse: https://railway.app
2. Clique: **Login with GitHub**
3. Autorize Railway
4. Clique: **New Project**
5. Selecione: **Deploy from GitHub repo**
6. Escolha: **iptv-player-brasil**

### 3.2. Aguardar Deploy

Railway automaticamente:
- ✅ Detecta que é Next.js
- ✅ Instala dependências
- ✅ Faz o build
- ✅ Inicia a aplicação
- ✅ Gera uma URL pública

**Tempo**: 2-5 minutos ⏱️

### 3.3. Obter URL

Após o deploy:
1. Vá em **Settings** → **Domains**
2. Clique em **Generate Domain**
3. Copie a URL (ex: `iptv-player-brasil-production.up.railway.app`)

---

## ✅ Verificar Deploy

Acesse a URL do Railway e teste:

- [ ] ✅ Página inicial carrega
- [ ] ✅ Sidebar abre/fecha
- [ ] ✅ Botão "Adicionar Playlist" funciona
- [ ] ✅ Modal de playlist abre
- [ ] ✅ Categorias funcionam
- [ ] ✅ Busca funciona

---

## 🔄 Próximas Atualizações

Sempre que fizer mudanças:

```bash
git add .
git commit -m "Descrição da mudança"
git push github main
```

Railway automaticamente:
1. Detecta o push
2. Faz novo build
3. Faz deploy
4. URL permanece a mesma

---

## 🎨 Personalizações Opcionais

### Domínio Personalizado

1. Railway → **Settings** → **Domains**
2. **Add Custom Domain**
3. Configure DNS (Railway mostra como)

### Variáveis de Ambiente

Se precisar adicionar variáveis:
1. Railway → **Variables**
2. Adicione: `NOME=valor`
3. Railway redeploya automaticamente

---

## 🐛 Problemas Comuns

### "Permission denied" no GitHub

**Solução**:
```bash
# Gere um token: https://github.com/settings/tokens
# Use o token como senha quando o git pedir
```

### Build falha no Railway

**Solução**:
1. Verifique os logs no Railway Dashboard
2. Teste localmente: `npm run build`
3. Certifique-se que `package-lock.json` foi enviado

### Aplicação não inicia

**Solução**:
1. Verifique logs de runtime no Railway
2. Confirme que porta está correta (Railway usa variável PORT)
3. Teste localmente: `npm start`

---

## 📚 Documentação Completa

Para mais detalhes, consulte:
- [DEPLOY.md](./DEPLOY.md) - Guia completo de deploy
- [README.md](./README.md) - Documentação do projeto
- [Railway Docs](https://docs.railway.app) - Documentação Railway

---

## 🎉 Pronto!

Seu IPTV Player está rodando em:
```
🌐 https://seu-app.up.railway.app
```

**Próximos Passos**:
1. ✅ Adicione suas playlists M3U/M3U8
2. ✅ Compartilhe a URL com amigos
3. ✅ Personalize com seu domínio (opcional)
4. ✅ Configure favoritos

---

## 📞 Precisa de Ajuda?

- 📖 Leia [DEPLOY.md](./DEPLOY.md) para troubleshooting detalhado
- 🐛 Verifique os logs no Railway Dashboard
- 💬 Consulte [Railway Discord](https://discord.gg/railway)

**Aproveite seu IPTV Player!** 📺✨
