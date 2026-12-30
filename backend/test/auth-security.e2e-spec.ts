import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { Game as PrismaGame, Prisma, User as PrismaUser } from '@prisma/client';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { configureApp } from '../src/app.setup';
import { INITIAL_GAMES } from '../src/games/data/initial-games';
import { PrismaService } from '../src/prisma/prisma.service';

function makePrismaError(code: string): Prisma.PrismaClientKnownRequestError {
  return new Prisma.PrismaClientKnownRequestError(`Prisma error ${code}`, {
    code,
    clientVersion: '6.19.3',
  });
}

function createInMemoryPrismaMock() {
  const users = new Map<string, PrismaUser>();
  const games = new Map<string, PrismaGame>(
    INITIAL_GAMES.map((game) => [
      game.id,
      {
        ...game,
        screenshots: game.screenshots as unknown as Prisma.JsonValue,
        requirements: game.requirements as unknown as Prisma.JsonValue,
        createdAt: new Date(game.createdAt),
        updatedAt: new Date(game.updatedAt),
      },
    ]),
  );

  let userSeq = 1;

  const pickUser = (user: PrismaUser, select?: Record<string, boolean>) => {
    if (!select) return { ...user };
    const result: Record<string, unknown> = {};
    for (const [key, enabled] of Object.entries(select)) {
      if (enabled) result[key] = user[key as keyof PrismaUser];
    }
    return result;
  };

  return {
    _users: users,
    user: {
      create: jest.fn(async ({ data, select }) => {
        for (const existing of users.values()) {
          if (existing.email === data.email) throw makePrismaError('P2002');
        }
        const now = new Date();
        const record: PrismaUser = {
          id: `usr_test_${userSeq++}`,
          name: data.name,
          email: data.email,
          password: data.password,
          role: data.role ?? 'USER',
          createdAt: now,
          updatedAt: now,
        };
        users.set(record.id, record);
        return pickUser(record, select);
      }),
      findUnique: jest.fn(async ({ where, select }) => {
        let found: PrismaUser | undefined;
        if (where.id) found = users.get(where.id);
        else if (where.email) {
          found = Array.from(users.values()).find((u) => u.email === where.email);
        }
        return found ? pickUser(found, select) : null;
      }),
      findUniqueOrThrow: jest.fn(async ({ where, select }) => {
        let found: PrismaUser | undefined;
        if (where.id) found = users.get(where.id);
        else if (where.email) {
          found = Array.from(users.values()).find((u) => u.email === where.email);
        }
        if (!found) throw makePrismaError('P2025');
        return pickUser(found, select);
      }),
    },
    game: {
      findMany: jest.fn(async () => Array.from(games.values())),
      findUniqueOrThrow: jest.fn(async ({ where }) => {
        const found = games.get(where.id);
        if (!found) throw makePrismaError('P2025');
        return found;
      }),
      findFirst: jest.fn(async ({ where }) => {
        const all = Array.from(games.values());
        if (where?.OR) {
          return (
            all.find((g) =>
              where.OR.some((cond: { id?: string; title?: { equals: string } }) => {
                if (cond.id && g.id === cond.id) return true;
                if (
                  cond.title?.equals &&
                  g.title.toLowerCase() === cond.title.equals.toLowerCase()
                ) {
                  return true;
                }
                return false;
              }),
            ) ?? null
          );
        }
        if (where?.id?.not && where?.title?.equals) {
          return (
            all.find(
              (g) =>
                g.id !== where.id.not &&
                g.title.toLowerCase() === where.title.equals.toLowerCase(),
            ) ?? null
          );
        }
        return null;
      }),
      create: jest.fn(async ({ data }) => {
        if (games.has(data.id)) throw makePrismaError('P2002');
        const now = new Date();
        const record: PrismaGame = {
          ...data,
          tag: data.tag ?? null,
          createdAt: now,
          updatedAt: now,
        };
        games.set(record.id, record);
        return record;
      }),
      update: jest.fn(async ({ where, data }) => {
        const existing = games.get(where.id);
        if (!existing) throw makePrismaError('P2025');
        const updated: PrismaGame = {
          ...existing,
          ...data,
          updatedAt: new Date(),
        };
        games.set(updated.id, updated);
        return updated;
      }),
      delete: jest.fn(async ({ where }) => {
        const existing = games.get(where.id);
        if (!existing) throw makePrismaError('P2025');
        games.delete(where.id);
        return existing;
      }),
      count: jest.fn(async () => games.size),
      aggregate: jest.fn(async () => ({ _avg: { rating: 4.64 }, _sum: { sizeGB: 1394 } })),
    },
  };
}

describe('GAMEHUB JWT Auth & Keamanan Dasar (E2E)', () => {
  let app: INestApplication;
  let prismaMock: ReturnType<typeof createInMemoryPrismaMock>;
  let accessToken = '';

  beforeAll(async () => {
    process.env.JWT_SECRET = 'e2e-test-jwt-secret-key-at-least-32-chars-long';
    process.env.JWT_EXPIRES_IN = '1d';

    prismaMock = createInMemoryPrismaMock();

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(PrismaService)
      .useValue(prismaMock)
      .compile();

    app = moduleFixture.createNestApplication();
    configureApp(app);
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('menyediakan endpoint publik GET / dan GET /health tanpa membocorkan secret', async () => {
    const rootRes = await request(app.getHttpServer()).get('/').expect(200);
    expect(rootRes.body).toEqual({
      status: 'ok',
      service: 'gamehub-api',
      health: '/health',
    });

    const res = await request(app.getHttpServer()).get('/health').expect(200);

    expect(res.body.status).toBe('ok');
    expect(res.body.service).toBe('gamehub-api');
    expect(typeof res.body.timestamp).toBe('string');
    expect(res.body.jwtSecret).toBeUndefined();
    expect(res.body.databaseUrl).toBeUndefined();
  });

  it('mengizinkan CORS lintas origin sesuai CORS_ORIGIN dengan header Authorization dan credentials', async () => {
    const res = await request(app.getHttpServer())
      .options('/games')
      .set('Origin', 'http://localhost:5173')
      .set('Access-Control-Request-Method', 'POST')
      .set('Access-Control-Request-Headers', 'Content-Type,Authorization')
      .expect(204);

    expect(res.headers['access-control-allow-origin']).toBe('http://localhost:5173');
    expect(res.headers['access-control-allow-credentials']).toBe('true');
    expect(res.headers['access-control-allow-headers']).toContain('Authorization');
  });

  it('memasang security headers Helmet dan menghapus X-Powered-By pada response API', async () => {
    const res = await request(app.getHttpServer()).get('/games').expect(200);

    expect(Array.isArray(res.body)).toBe(true);
    expect(res.headers['content-security-policy']).toContain("default-src 'self'");
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['x-frame-options']).toBe('DENY');
    expect(res.headers['referrer-policy']).toBe('no-referrer');
    expect(res.headers['x-powered-by']).toBeUndefined();
  });

  it('menolak akses endpoint privat tanpa token dengan 401 Unauthorized', async () => {
    await request(app.getHttpServer()).get('/auth/me').expect(401);
    await request(app.getHttpServer()).get('/auth/profile').expect(401);

    await request(app.getHttpServer())
      .post('/games')
      .send({
        title: 'Unauthorized Game',
        description: 'Harus ditolak 401 karena tidak menyertakan token JWT.',
        genres: ['Action'],
        developer: 'Test Studio',
        releaseISO: '2025-01-01',
        rating: 4.5,
        sizeGB: 20,
      })
      .expect(401);

    await request(app.getHttpServer())
      .patch('/games/elden-ring')
      .send({ rating: 5.0 })
      .expect(401);

    await request(app.getHttpServer()).delete('/games/elden-ring').expect(401);
  });

  it('menolak akses endpoint privat dengan token JWT tidak valid (401)', async () => {
    await request(app.getHttpServer())
      .get('/auth/me')
      .set('Authorization', 'Bearer token.tidak.valid')
      .expect(401);

    await request(app.getHttpServer())
      .get('/auth/profile')
      .set('Authorization', 'Bearer token.tidak.valid')
      .expect(401);
  });

  it('mendaftarkan akun baru dengan password ter-hash bcrypt dan mengembalikan accessToken', async () => {
    const res = await request(app.getHttpServer())
      .post('/auth/register')
      .send({
        name: 'Zakaria Tester',
        email: 'zakaria.e2e@gamehub.local',
        password: 'SecurePassword123!',
      })
      .expect(201);

    expect(res.body.accessToken).toBeTruthy();
    expect(res.body.tokenType).toBe('Bearer');
    expect(res.body.user.email).toBe('zakaria.e2e@gamehub.local');
    expect(res.body.user.password).toBeUndefined();

    const storedUser = Array.from(prismaMock._users.values()).find(
      (u) => u.email === 'zakaria.e2e@gamehub.local',
    );
    expect(storedUser).toBeDefined();
    expect(storedUser?.password).not.toBe('SecurePassword123!');
    expect(storedUser?.password).toMatch(/^\$2[aby]\$10\$/);
  });

  it('melakukan login valid dan menerbitkan accessToken JWT', async () => {
    const res = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'zakaria.e2e@gamehub.local',
        password: 'SecurePassword123!',
      })
      .expect(200);

    expect(typeof res.body.accessToken).toBe('string');
    expect(res.body.tokenType).toBe('Bearer');
    expect(res.body.user.email).toBe('zakaria.e2e@gamehub.local');
    expect(res.body.user.password).toBeUndefined();
    accessToken = res.body.accessToken;
  });

  it('mengizinkan akses GET /auth/me, GET /auth/profile, dan CRUD /games ketika menyertakan Authorization: Bearer <token>', async () => {
    const meRes = await request(app.getHttpServer())
      .get('/auth/me')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);

    expect(meRes.body.email).toBe('zakaria.e2e@gamehub.local');
    expect(meRes.body.password).toBeUndefined();

    const profileRes = await request(app.getHttpServer())
      .get('/auth/profile')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);

    expect(profileRes.body.email).toBe('zakaria.e2e@gamehub.local');
    expect(profileRes.body.password).toBeUndefined();

    const createRes = await request(app.getHttpServer())
      .post('/games')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({
        title: 'Silksong E2E Test',
        description: 'Pengujian pembuatan game melalui endpoint privat dengan JWT Bearer valid.',
        genres: ['Action', 'Adventure'],
        developer: 'Team Cherry',
        releaseISO: '2025-09-04',
        rating: 4.9,
        sizeGB: 12,
      })
      .expect(201);

    const createdId = createRes.body.id;
    expect(createdId).toBe('silksong-e2e-test');

    await request(app.getHttpServer())
      .patch(`/games/${createdId}`)
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ rating: 5.0 })
      .expect(200);

    await request(app.getHttpServer())
      .delete(`/games/${createdId}`)
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);
  });

  it('memvalidasi input berbahaya (skema javascript: XSS dan field tak dikenal -> 400)', async () => {
    await request(app.getHttpServer())
      .post('/games')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({
        title: 'XSS Payload Game',
        description: 'Menguji penolakan skema URL berbahaya pada field gambar cover.',
        genres: ['Action'],
        developer: 'Security Tester',
        releaseISO: '2025-01-01',
        rating: 4.0,
        sizeGB: 10,
        cover: 'javascript:alert(1)',
      })
      .expect(400);
  });

  it('mengembalikan 429 Too Many Requests setelah melewati batas rate limit pada POST /auth/login', async () => {
    // 1 login sukses sebelumnya sudah memakai kuota 1/5 pada IP ini; kirim 4 lagi -> ke-6 harus 429
    for (let i = 0; i < 4; i++) {
      await request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: 'zakaria.e2e@gamehub.local',
          password: 'PasswordSalahTerus123!',
        })
        .expect(401);
    }

    const throttledRes = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'zakaria.e2e@gamehub.local',
        password: 'PasswordSalahTerus123!',
      })
      .expect(429);

    expect(throttledRes.status).toBe(429);
  });
});
