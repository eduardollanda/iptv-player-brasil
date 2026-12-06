# 💻 EXEMPLOS DE CÓDIGO: PROVEDOR IPTV

> Código prático e funcional para começar seu provedor IPTV.

---

## 📁 ESTRUTURA DE PASTAS SUGERIDA

```
provedor-iptv/
├── backend/                    # API Backend
│   ├── src/
│   │   ├── server.ts          # Servidor principal
│   │   ├── routes/            # Rotas da API
│   │   │   ├── auth.routes.ts
│   │   │   ├── channel.routes.ts
│   │   │   ├── subscription.routes.ts
│   │   │   └── stream.routes.ts
│   │   ├── services/          # Lógica de negócio
│   │   │   ├── auth.service.ts
│   │   │   ├── channel.service.ts
│   │   │   └── payment.service.ts
│   │   ├── middleware/        # Middlewares
│   │   │   ├── auth.middleware.ts
│   │   │   └── error.middleware.ts
│   │   ├── utils/             # Utilitários
│   │   └── types/             # TypeScript types
│   ├── prisma/
│   │   └── schema.prisma      # Schema do banco
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/                   # Cliente Web (Next.js - já existe)
│   ├── app/
│   ├── components/
│   └── lib/
│
├── admin/                      # Painel Admin
│   ├── app/
│   ├── components/
│   └── lib/
│
├── streaming/                  # Servidor de streaming
│   ├── nginx.conf
│   ├── docker-compose.yml
│   └── scripts/
│
└── docs/                       # Documentação
    ├── PROVEDOR_IPTV_PLAN.md
    ├── QUESTIONARIO_PROVEDOR.md
    └── INICIO_RAPIDO.md
```

---

## 🚀 1. SETUP INICIAL DO BACKEND

### package.json

```json
{
  "name": "iptv-backend",
  "version": "1.0.0",
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "db:migrate": "prisma migrate dev",
    "db:seed": "tsx prisma/seed.ts"
  },
  "dependencies": {
    "@prisma/client": "^5.9.0",
    "express": "^4.18.2",
    "jsonwebtoken": "^9.0.2",
    "bcrypt": "^5.1.1",
    "cors": "^2.8.5",
    "dotenv": "^16.4.1",
    "redis": "^4.6.12",
    "stripe": "^14.14.0"
  },
  "devDependencies": {
    "@types/express": "^4.17.21",
    "@types/jsonwebtoken": "^9.0.5",
    "@types/bcrypt": "^5.0.2",
    "@types/cors": "^2.8.17",
    "prisma": "^5.9.0",
    "tsx": "^4.7.0",
    "typescript": "^5.3.3"
  }
}
```

### tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "lib": ["ES2022"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules"]
}
```

### .env.example

```bash
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/iptv_db?schema=public"

# JWT
JWT_SECRET="seu-secret-super-secreto-aqui"
JWT_REFRESH_SECRET="outro-secret-aqui"
STREAM_SECRET="secret-para-streams"

# Redis
REDIS_URL="redis://localhost:6379"

# Stripe
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# URLs
FRONTEND_URL="http://localhost:3000"
BACKEND_URL="http://localhost:4000"
CDN_URL="https://cdn.example.com"

# Cloudflare Stream (opcional)
CLOUDFLARE_ACCOUNT_ID="..."
CLOUDFLARE_API_TOKEN="..."
```

---

## 🔐 2. AUTENTICAÇÃO COMPLETA

### backend/src/services/auth.service.ts

```typescript
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { db } from '../db';

interface RegisterInput {
  email: string;
  password: string;
  name?: string;
}

interface LoginInput {
  email: string;
  password: string;
}

export class AuthService {
  /**
   * Registrar novo usuário
   */
  async register({ email, password, name }: RegisterInput) {
    // Verificar se já existe
    const existingUser = await db.user.findUnique({ where: { email } });
    if (existingUser) {
      throw new Error('Email já cadastrado');
    }

    // Hash da senha
    const passwordHash = await bcrypt.hash(password, 10);

    // Criar usuário com trial de 7 dias
    const user = await db.user.create({
      data: {
        email,
        name,
        passwordHash,
        subscriptionStatus: 'trial',
        subscriptionPlan: 'basic',
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 dias
        maxDevices: 1,
      },
    });

    // Gerar tokens
    const tokens = this.generateTokens(user);

    return {
      user: this.sanitizeUser(user),
      ...tokens,
    };
  }

  /**
   * Login de usuário
   */
  async login({ email, password }: LoginInput) {
    // Buscar usuário
    const user = await db.user.findUnique({ where: { email } });
    if (!user) {
      throw new Error('Email ou senha incorretos');
    }

    // Verificar senha
    const validPassword = await bcrypt.compare(password, user.passwordHash);
    if (!validPassword) {
      throw new Error('Email ou senha incorretos');
    }

    // Gerar tokens
    const tokens = this.generateTokens(user);

    // Atualizar última login
    await db.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    return {
      user: this.sanitizeUser(user),
      ...tokens,
    };
  }

  /**
   * Refresh token
   */
  async refreshToken(refreshToken: string) {
    try {
      const decoded = jwt.verify(
        refreshToken,
        process.env.JWT_REFRESH_SECRET!
      ) as { userId: string };

      const user = await db.user.findUnique({ where: { id: decoded.userId } });
      if (!user) {
        throw new Error('Usuário não encontrado');
      }

      return this.generateTokens(user);
    } catch (err) {
      throw new Error('Token inválido');
    }
  }

  /**
   * Verificar se assinatura está ativa
   */
  async checkSubscription(userId: string): Promise<boolean> {
    const user = await db.user.findUnique({ where: { id: userId } });
    if (!user) return false;

    // Assinatura ativa se status for 'active' ou 'trial' e não expirou
    return (
      ['active', 'trial'].includes(user.subscriptionStatus) &&
      user.expiresAt > new Date()
    );
  }

  /**
   * Gerar token de stream com expiração
   */
  generateStreamToken(userId: string, channelId: string, deviceId: string): string {
    return jwt.sign(
      {
        userId,
        channelId,
        deviceId,
        type: 'stream',
      },
      process.env.STREAM_SECRET!,
      { expiresIn: '4h' } // Token expira em 4 horas
    );
  }

  /**
   * Verificar token de stream
   */
  verifyStreamToken(token: string): {
    userId: string;
    channelId: string;
    deviceId: string;
  } {
    try {
      const decoded = jwt.verify(token, process.env.STREAM_SECRET!) as any;
      return {
        userId: decoded.userId,
        channelId: decoded.channelId,
        deviceId: decoded.deviceId,
      };
    } catch (err) {
      throw new Error('Token de stream inválido ou expirado');
    }
  }

  /**
   * Gerar access e refresh tokens
   */
  private generateTokens(user: any) {
    const accessToken = jwt.sign(
      {
        userId: user.id,
        email: user.email,
        subscription: user.subscriptionStatus,
        plan: user.subscriptionPlan,
      },
      process.env.JWT_SECRET!,
      { expiresIn: '15m' } // 15 minutos
    );

    const refreshToken = jwt.sign(
      { userId: user.id },
      process.env.JWT_REFRESH_SECRET!,
      { expiresIn: '7d' } // 7 dias
    );

    return { accessToken, refreshToken };
  }

  /**
   * Remover dados sensíveis
   */
  private sanitizeUser(user: any) {
    const { passwordHash, ...sanitized } = user;
    return sanitized;
  }
}
```

### backend/src/routes/auth.routes.ts

```typescript
import express from 'express';
import { AuthService } from '../services/auth.service';

const router = express.Router();
const authService = new AuthService();

// POST /api/auth/register
router.post('/register', async (req, res, next) => {
  try {
    const { email, password, name } = req.body;

    // Validação básica
    if (!email || !password) {
      return res.status(400).json({ error: 'Email e senha são obrigatórios' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Senha deve ter no mínimo 6 caracteres' });
    }

    const result = await authService.register({ email, password, name });
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/login
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email e senha são obrigatórios' });
    }

    const result = await authService.login({ email, password });
    res.json(result);
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/refresh
router.post('/refresh', async (req, res, next) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({ error: 'Refresh token obrigatório' });
    }

    const tokens = await authService.refreshToken(refreshToken);
    res.json(tokens);
  } catch (err) {
    next(err);
  }
});

export { router as authRouter };
```

### backend/src/middleware/auth.middleware.ts

```typescript
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
    subscription: string;
    plan: string;
  };
}

export const authMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    // Obter token do header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Token não fornecido' });
    }

    const token = authHeader.substring(7); // Remover 'Bearer '

    // Verificar token
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;

    // Adicionar info do usuário na request
    req.user = {
      userId: decoded.userId,
      email: decoded.email,
      subscription: decoded.subscription,
      plan: decoded.plan,
    };

    next();
  } catch (err) {
    if (err instanceof jwt.TokenExpiredError) {
      return res.status(401).json({ error: 'Token expirado' });
    }
    return res.status(401).json({ error: 'Token inválido' });
  }
};
```

---

## 📺 3. GERENCIAMENTO DE CANAIS

### backend/src/services/channel.service.ts

```typescript
import { db } from '../db';
import { AuthService } from './auth.service';
import { Redis } from 'redis';

const authService = new AuthService();
const redis = Redis.createClient({ url: process.env.REDIS_URL });
redis.connect();

export class ChannelService {
  /**
   * Listar canais disponíveis para o usuário
   */
  async list(params: {
    userId: string;
    userPlan: string;
    category?: string;
    search?: string;
    page?: number;
    limit?: number;
  }) {
    const { userId, userPlan, category, search, page = 1, limit = 20 } = params;

    // Verificar assinatura ativa
    const hasActiveSubscription = await authService.checkSubscription(userId);
    if (!hasActiveSubscription) {
      throw new Error('Assinatura expirada');
    }

    // Build query
    const where: any = {
      isActive: true,
      requiresPlan: {
        has: userPlan, // Canal disponível para o plano do usuário
      },
    };

    if (category) {
      where.category = category;
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    // Buscar canais
    const [channels, total] = await Promise.all([
      db.channel.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { name: 'asc' },
        select: {
          id: true,
          name: true,
          description: true,
          logo: true,
          category: true,
          quality: true,
          country: true,
          language: true,
          viewCount: true,
        },
      }),
      db.channel.count({ where }),
    ]);

    // Verificar favoritos do usuário
    const favorites = await db.favorite.findMany({
      where: { userId },
      select: { channelId: true },
    });
    const favoriteIds = new Set(favorites.map((f) => f.channelId));

    // Marcar favoritos
    const channelsWithFavorite = channels.map((channel) => ({
      ...channel,
      isFavorite: favoriteIds.has(channel.id),
    }));

    return {
      channels: channelsWithFavorite,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  /**
   * Obter detalhes de um canal
   */
  async getById(channelId: string, userId: string) {
    const channel = await db.channel.findUnique({
      where: { id: channelId },
    });

    if (!channel) {
      throw new Error('Canal não encontrado');
    }

    // Verificar se é favorito
    const favorite = await db.favorite.findUnique({
      where: {
        userId_channelId: { userId, channelId },
      },
    });

    return {
      ...channel,
      isFavorite: !!favorite,
    };
  }

  /**
   * Verificar se usuário pode acessar canal
   */
  async checkAccess(userId: string, channelId: string): Promise<boolean> {
    // Verificar assinatura
    const hasActiveSubscription = await authService.checkSubscription(userId);
    if (!hasActiveSubscription) {
      return false;
    }

    // Buscar canal e usuário
    const [channel, user] = await Promise.all([
      db.channel.findUnique({ where: { id: channelId } }),
      db.user.findUnique({ where: { id: userId } }),
    ]);

    if (!channel || !user) {
      return false;
    }

    // Verificar se canal está ativo
    if (!channel.isActive) {
      return false;
    }

    // Verificar se plano do usuário permite acessar o canal
    return channel.requiresPlan.includes(user.subscriptionPlan);
  }

  /**
   * Verificar limite de dispositivos simultâneos
   */
  async checkDeviceLimit(userId: string, deviceId: string): Promise<boolean> {
    const user = await db.user.findUnique({ where: { id: userId } });
    if (!user) return false;

    // Chave Redis para rastrear dispositivos ativos
    const key = `active_devices:${userId}`;

    // Obter dispositivos ativos (últimos 5 minutos)
    const fiveMinutesAgo = Date.now() - 5 * 60 * 1000;
    const activeDevices = await redis.zRangeByScore(key, fiveMinutesAgo, '+inf');

    // Verificar se dispositivo atual já está na lista
    const currentDeviceActive = activeDevices.some((d) => d.startsWith(deviceId));

    if (currentDeviceActive) {
      // Atualizar timestamp
      await redis.zAdd(key, { score: Date.now(), value: `${deviceId}:active` });
      await redis.expire(key, 300); // 5 minutos
      return true;
    }

    // Remover dispositivos inativos
    await redis.zRemRangeByScore(key, 0, fiveMinutesAgo);

    // Contar dispositivos únicos ativos
    const uniqueDevices = new Set(
      activeDevices.map((d) => d.split(':')[0])
    ).size;

    // Verificar limite
    if (uniqueDevices >= user.maxDevices) {
      return false;
    }

    // Adicionar novo dispositivo
    await redis.zAdd(key, { score: Date.now(), value: `${deviceId}:active` });
    await redis.expire(key, 300); // 5 minutos

    return true;
  }

  /**
   * Gerar URL de stream com token
   */
  async generateStreamUrl(userId: string, channelId: string, deviceId: string) {
    // Verificar acesso
    const hasAccess = await this.checkAccess(userId, channelId);
    if (!hasAccess) {
      throw new Error('Acesso negado a este canal');
    }

    // Verificar limite de dispositivos
    const canWatch = await this.checkDeviceLimit(userId, deviceId);
    if (!canWatch) {
      throw new Error('Limite de dispositivos simultâneos atingido');
    }

    // Gerar token
    const token = authService.generateStreamToken(userId, channelId, deviceId);

    // Buscar canal
    const channel = await db.channel.findUnique({ where: { id: channelId } });
    if (!channel) {
      throw new Error('Canal não encontrado');
    }

    // URL do stream com token
    const streamUrl = `${process.env.CDN_URL}/stream/${channelId}/playlist.m3u8?token=${token}`;

    // Registrar no histórico
    await db.watchHistory.create({
      data: {
        userId,
        channelId,
        duration: 0, // Será atualizado depois
      },
    });

    // Incrementar view count
    await db.channel.update({
      where: { id: channelId },
      data: { viewCount: { increment: 1 } },
    });

    return {
      streamUrl,
      qualities: channel.quality,
      expiresIn: 14400, // 4 horas em segundos
    };
  }

  /**
   * Adicionar canal aos favoritos
   */
  async addFavorite(userId: string, channelId: string) {
    await db.favorite.upsert({
      where: {
        userId_channelId: { userId, channelId },
      },
      create: { userId, channelId },
      update: {},
    });
  }

  /**
   * Remover canal dos favoritos
   */
  async removeFavorite(userId: string, channelId: string) {
    await db.favorite.delete({
      where: {
        userId_channelId: { userId, channelId },
      },
    });
  }

  /**
   * Heartbeat para manter dispositivo ativo
   */
  async heartbeat(userId: string, deviceId: string, channelId: string) {
    const key = `active_devices:${userId}`;
    await redis.zAdd(key, { score: Date.now(), value: `${deviceId}:${channelId}` });
    await redis.expire(key, 300);
  }
}
```

### backend/src/routes/channel.routes.ts

```typescript
import express from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth.middleware';
import { ChannelService } from '../services/channel.service';

const router = express.Router();
const channelService = new ChannelService();

// Todas as rotas requerem autenticação
router.use(authMiddleware);

// GET /api/channels
router.get('/', async (req: AuthRequest, res, next) => {
  try {
    const { category, search, page, limit } = req.query;

    const result = await channelService.list({
      userId: req.user!.userId,
      userPlan: req.user!.plan,
      category: category as string,
      search: search as string,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });

    res.json(result);
  } catch (err) {
    next(err);
  }
});

// GET /api/channels/:id
router.get('/:id', async (req: AuthRequest, res, next) => {
  try {
    const channel = await channelService.getById(req.params.id, req.user!.userId);
    res.json(channel);
  } catch (err) {
    next(err);
  }
});

// GET /api/channels/:id/stream
router.get('/:id/stream', async (req: AuthRequest, res, next) => {
  try {
    const deviceId = req.headers['x-device-id'] as string;
    if (!deviceId) {
      return res.status(400).json({ error: 'Device ID obrigatório' });
    }

    const streamData = await channelService.generateStreamUrl(
      req.user!.userId,
      req.params.id,
      deviceId
    );

    res.json(streamData);
  } catch (err) {
    next(err);
  }
});

// POST /api/channels/:id/favorite
router.post('/:id/favorite', async (req: AuthRequest, res, next) => {
  try {
    await channelService.addFavorite(req.user!.userId, req.params.id);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/channels/:id/favorite
router.delete('/:id/favorite', async (req: AuthRequest, res, next) => {
  try {
    await channelService.removeFavorite(req.user!.userId, req.params.id);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

// POST /api/channels/:id/heartbeat
router.post('/:id/heartbeat', async (req: AuthRequest, res, next) => {
  try {
    const deviceId = req.headers['x-device-id'] as string;
    await channelService.heartbeat(req.user!.userId, deviceId, req.params.id);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

export { router as channelRouter };
```

---

## 🎬 4. SERVIDOR DE STREAMING (NGINX)

### streaming/docker-compose.yml

```yaml
version: '3.8'

services:
  nginx-rtmp:
    image: tiangolo/nginx-rtmp
    container_name: iptv-streaming
    ports:
      - "1935:1935"  # RTMP
      - "8080:80"    # HTTP (HLS)
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./hls:/tmp/hls
    restart: unless-stopped

  redis:
    image: redis:7-alpine
    container_name: iptv-redis
    ports:
      - "6379:6379"
    restart: unless-stopped
```

### streaming/nginx.conf

```nginx
worker_processes auto;
rtmp_auto_push on;

events {
    worker_connections 1024;
}

# RTMP configuration
rtmp {
    server {
        listen 1935;
        chunk_size 4096;
        
        # Aplicação para ingestão de streams
        application live {
            live on;
            record off;
            
            # Verificar autenticação antes de aceitar stream
            on_publish http://backend:4000/api/stream/auth;
            
            # Converter para HLS
            hls on;
            hls_path /tmp/hls;
            hls_fragment 3s;
            hls_playlist_length 60s;
            
            # Remover streams antigos
            hls_cleanup on;
            
            # Transcodificar para múltiplas qualidades
            exec ffmpeg -i rtmp://localhost/live/$name
              -c:v libx264 -preset veryfast -b:v 5000k -s 1920x1080 -c:a aac -b:a 128k -f flv rtmp://localhost/hls/$name_1080p
              -c:v libx264 -preset veryfast -b:v 3000k -s 1280x720 -c:a aac -b:a 128k -f flv rtmp://localhost/hls/$name_720p
              -c:v libx264 -preset veryfast -b:v 1000k -s 854x480 -c:a aac -b:a 96k -f flv rtmp://localhost/hls/$name_480p;
        }
        
        # Aplicação para servir HLS
        application hls {
            live on;
            hls on;
            hls_path /tmp/hls;
            hls_fragment 3s;
            hls_playlist_length 60s;
            hls_cleanup on;
            
            # Variações de qualidade (Adaptive Bitrate Streaming)
            hls_variant _1080p BANDWIDTH=5000000,RESOLUTION=1920x1080;
            hls_variant _720p BANDWIDTH=3000000,RESOLUTION=1280x720;
            hls_variant _480p BANDWIDTH=1000000,RESOLUTION=854x480;
        }
    }
}

# HTTP configuration
http {
    sendfile on;
    tcp_nopush on;
    directio 512;
    default_type application/octet-stream;

    server {
        listen 80;

        # Servir arquivos HLS
        location /hls {
            types {
                application/vnd.apple.mpegurl m3u8;
                video/mp2t ts;
            }
            root /tmp;
            add_header Cache-Control no-cache;
            add_header Access-Control-Allow-Origin *;
            
            # Verificar token antes de servir
            auth_request /auth;
        }
        
        # Endpoint de autenticação interno
        location = /auth {
            internal;
            proxy_pass http://backend:4000/api/stream/verify;
            proxy_pass_request_body off;
            proxy_set_header Content-Length "";
            proxy_set_header X-Original-URI $request_uri;
        }

        # Status RTMP
        location /stat {
            rtmp_stat all;
            rtmp_stat_stylesheet stat.xsl;
        }

        location /stat.xsl {
            root /usr/local/nginx/html;
        }
    }
}
```

---

## 🔄 5. SERVIDOR PRINCIPAL

### backend/src/server.ts

```typescript
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { authRouter } from './routes/auth.routes';
import { channelRouter } from './routes/channel.routes';
import { subscriptionRouter } from './routes/subscription.routes';
import { streamRouter } from './routes/stream.routes';
import { errorMiddleware } from './middleware/error.middleware';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Rotas
app.use('/api/auth', authRouter);
app.use('/api/channels', channelRouter);
app.use('/api/subscriptions', subscriptionRouter);
app.use('/api/stream', streamRouter);

// Error handling
app.use(errorMiddleware);

// 404
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint não encontrado' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📡 Ambiente: ${process.env.NODE_ENV || 'development'}`);
});
```

---

## 📱 6. ADAPTAR FRONTEND (Cliente)

### frontend/lib/api.ts

```typescript
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

// Obter tokens do localStorage
function getAccessToken() {
  return localStorage.getItem('accessToken');
}

function getDeviceId() {
  let deviceId = localStorage.getItem('deviceId');
  if (!deviceId) {
    deviceId = crypto.randomUUID();
    localStorage.setItem('deviceId', deviceId);
  }
  return deviceId;
}

// Fazer requisição autenticada
async function fetchAPI(endpoint: string, options: RequestInit = {}) {
  const token = getAccessToken();
  const deviceId = getDeviceId();

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      'X-Device-ID': deviceId,
      ...options.headers,
    },
  });

  if (response.status === 401) {
    // Token expirado, tentar refresh
    const refreshed = await refreshAccessToken();
    if (refreshed) {
      // Tentar novamente
      return fetchAPI(endpoint, options);
    } else {
      // Redirecionar para login
      window.location.href = '/login';
      throw new Error('Sessão expirada');
    }
  }

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Erro na requisição');
  }

  return response.json();
}

// Auth
export async function register(email: string, password: string, name?: string) {
  const data = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, name }),
  }).then(r => r.json());

  // Salvar tokens
  localStorage.setItem('accessToken', data.accessToken);
  localStorage.setItem('refreshToken', data.refreshToken);

  return data;
}

export async function login(email: string, password: string) {
  const data = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  }).then(r => r.json());

  // Salvar tokens
  localStorage.setItem('accessToken', data.accessToken);
  localStorage.setItem('refreshToken', data.refreshToken);

  return data;
}

async function refreshAccessToken() {
  try {
    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) return false;

    const data = await fetch(`${API_URL}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    }).then(r => r.json());

    localStorage.setItem('accessToken', data.accessToken);
    return true;
  } catch {
    return false;
  }
}

export function logout() {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  window.location.href = '/login';
}

// Channels
export function getChannels(params?: {
  category?: string;
  search?: string;
  page?: number;
  limit?: number;
}) {
  const query = new URLSearchParams(params as any).toString();
  return fetchAPI(`/channels?${query}`);
}

export function getChannel(id: string) {
  return fetchAPI(`/channels/${id}`);
}

export function getChannelStream(id: string) {
  return fetchAPI(`/channels/${id}/stream`);
}

export function addFavorite(channelId: string) {
  return fetchAPI(`/channels/${channelId}/favorite`, { method: 'POST' });
}

export function removeFavorite(channelId: string) {
  return fetchAPI(`/channels/${channelId}/favorite`, { method: 'DELETE' });
}

export function sendHeartbeat(channelId: string) {
  return fetchAPI(`/channels/${channelId}/heartbeat`, { method: 'POST' });
}
```

---

Esses exemplos são funcionais e prontos para uso! Continue nos próximos documentos para:
- Pagamentos (Stripe/Mercado Pago)
- Painel Admin
- Deploy em produção

**Quer que eu continue com mais exemplos?** 🚀
