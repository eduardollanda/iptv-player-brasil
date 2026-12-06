# 🚀 Guia de Deploy - IPTV Player Brasil

Este guia irá ajudá-lo a fazer o deploy do IPTV Player Brasil no Railway.

## 📋 Pré-requisitos

1. Conta no GitHub (https://github.com)
2. Conta no Railway (https://railway.app)
3. Git instalado localmente

## 🔧 Passo 1: Criar Repositório no GitHub

### Opção A: Via Interface Web (Recomendado)

1. Acesse https://github.com/new
2. Preencha os dados:
   - **Repository name**: `iptv-player-brasil`
   - **Description**: `IPTV Player moderno com suporte a M3U/M3U8`
   - **Visibility**: Public (ou Private, se preferir)
   - **NÃO marque** "Initialize this repository with a README"
3. Clique em "Create repository"
4. Na página seguinte, copie a URL do repositório (formato: `https://github.com/eduardollanda/iptv-player-brasil.git`)

### Opção B: Via GitHub CLI (se autenticado)

```bash
gh repo create iptv-player-brasil --public --description "IPTV Player moderno com suporte a M3U/M3U8"
```

## 📤 Passo 2: Push para GitHub

Execute os seguintes comandos no diretório do projeto:

```bash
# Adicionar GitHub como remote
git remote add github https://github.com/eduardollanda/iptv-player-brasil.git

# Push do código
git push -u github main
```

Se você já tem um repositório existente e quer usar ele:
```bash
git remote add github https://github.com/SEU_USUARIO/SEU_REPO.git
git push -u github main
```

## 🚂 Passo 3: Deploy no Railway

### 3.1. Criar Conta e Projeto

1. Acesse https://railway.app e faça login com GitHub
2. Clique em "New Project"
3. Selecione "Deploy from GitHub repo"
4. Autorize o Railway a acessar seus repositórios
5. Selecione o repositório `iptv-player-brasil`

### 3.2. Configurar o Deploy

Railway detectará automaticamente que é um projeto Next.js e configurará:
- **Build Command**: `npm run build`
- **Start Command**: `npm start`
- **Node Version**: 20.x

Caso precise ajustar manualmente:
1. Vá em "Settings" do seu projeto
2. Configure:
   - **Build Command**: `npm run build`
   - **Start Command**: `npm start`
   - **Root Directory**: `/` (deixe vazio)

### 3.3. Variáveis de Ambiente (Opcional)

Se necessário, adicione as seguintes variáveis em "Variables":

```
NODE_ENV=production
PORT=3000
```

Railway automaticamente expõe a variável `PORT`, então você não precisa defini-la se usar `process.env.PORT` no código.

### 3.4. Deploy

1. Railway iniciará o deploy automaticamente após a configuração
2. Aguarde o build completar (geralmente 2-5 minutos)
3. Após o deploy, Railway fornecerá uma URL pública no formato:
   - `https://iptv-player-brasil-production.up.railway.app`

### 3.5. Configurar Domínio Personalizado (Opcional)

1. No Railway, vá em "Settings" → "Domains"
2. Clique em "Generate Domain" para um domínio railway.app gratuito
3. Ou adicione seu próprio domínio personalizado

## ✅ Passo 4: Verificar Deploy

1. Acesse a URL fornecida pelo Railway
2. Teste as funcionalidades:
   - ✓ Página inicial carrega
   - ✓ Sidebar funciona
   - ✓ Botão "Adicionar Playlist" abre o modal
   - ✓ É possível adicionar playlists
   - ✓ Canais são listados corretamente
   - ✓ Player de vídeo funciona

## 🔄 Atualizações Automáticas

Após o setup inicial, toda vez que você fizer push para a branch `main` do GitHub:

```bash
git add .
git commit -m "Sua mensagem de commit"
git push github main
```

Railway automaticamente:
1. Detecta o novo commit
2. Faz o build da aplicação
3. Deploy da nova versão
4. Mantém o mesmo URL

## 🐛 Troubleshooting

### Build Falha

1. Verifique os logs do build no Railway Dashboard
2. Confirme que todas as dependências estão em `package.json`
3. Execute `npm run build` localmente para testar

### Aplicação Não Inicia

1. Verifique os logs de runtime no Railway
2. Confirme que `npm start` funciona localmente
3. Verifique se o PORT está configurado corretamente

### Erros de CORS ou API

1. Adicione as variáveis de ambiente necessárias no Railway
2. Verifique se o domínio está correto nas configurações

## 📊 Monitoramento

Railway fornece:
- **Logs em tempo real**: Para debug e monitoramento
- **Métricas**: CPU, memória, e uso de rede
- **Health Checks**: Reinicia automaticamente se a aplicação cair

## 💰 Custos

Railway oferece:
- **Plano Free**: $5 de crédito/mês
  - Suficiente para aplicações de baixo tráfego
  - Sem cartão de crédito necessário para começar
- **Plano Developer**: $5/mês + uso
  - Créditos adicionais incluídos
  - Recomendado para produção

## 🔗 Links Úteis

- [Documentação Railway](https://docs.railway.app)
- [Railway Status](https://status.railway.app)
- [Railway Discord](https://discord.gg/railway)
- [Next.js Deploy Docs](https://nextjs.org/docs/deployment)

## 📞 Suporte

Se encontrar problemas:
1. Verifique os logs no Railway Dashboard
2. Consulte a documentação do Railway
3. Verifique o README.md do projeto para requisitos

---

✅ **Deploy Completo!** Seu IPTV Player Brasil está rodando em produção no Railway.
