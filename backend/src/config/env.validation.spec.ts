import {
  parseCorsOrigins,
  resolveServerPort,
  validateProductionEnv,
} from './env.validation';

describe('env.validation (Production Fail-Fast & CORS Parsing)', () => {
  it('mem-parse multi-origin CORS_ORIGIN dengan trimming spasi & penghapusan trailing slash', () => {
    const origins = parseCorsOrigins(
      ' https://gamehub.vercel.app/ , https://www.gamehub.id/// , http://localhost:5173/ ',
      'production',
    );
    expect(origins).toEqual([
      'https://gamehub.vercel.app',
      'https://www.gamehub.id',
      'http://localhost:5173',
    ]);
  });

  it('tidak menambahkan fallback localhost pada mode production jika CORS_ORIGIN kosong', () => {
    expect(parseCorsOrigins(undefined, 'production')).toEqual([]);
    expect(parseCorsOrigins(undefined, 'development')).toEqual([
      'http://localhost:5173',
      'http://127.0.0.1:5173',
    ]);
  });

  it('memvalidasi PORT dan menolak port di luar rentang', () => {
    expect(resolveServerPort(undefined)).toBe(3001);
    expect(resolveServerPort('10000')).toBe(10000);
    expect(() => resolveServerPort('not-a-port')).toThrow();
    expect(() => resolveServerPort('99999')).toThrow();
  });

  it('fail-fast di NODE_ENV=production bila DATABASE_URL, JWT_SECRET, atau CORS_ORIGIN belum valid', () => {
    expect(() =>
      validateProductionEnv({
        NODE_ENV: 'production',
        DATABASE_URL: '',
        JWT_SECRET: '',
        CORS_ORIGIN: '',
      }),
    ).toThrow(/DATABASE_URL/);

    expect(() =>
      validateProductionEnv({
        NODE_ENV: 'production',
        DATABASE_URL: 'postgresql://user:pass@ep-db.neon.tech/gamehub?sslmode=require',
        JWT_SECRET: 'CHANGE_ME_TO_A_STRONG_RANDOM_SECRET',
        CORS_ORIGIN: 'https://gamehub.vercel.app',
      }),
    ).toThrow(/JWT_SECRET/);
  });

  it('lolos validasi di NODE_ENV=production ketika seluruh env penting terisi valid', () => {
    expect(() =>
      validateProductionEnv({
        NODE_ENV: 'production',
        DATABASE_URL: 'postgresql://user:pass@ep-db.neon.tech/gamehub?sslmode=require',
        JWT_SECRET: 'a-very-strong-production-jwt-secret-key-at-least-32-chars',
        CORS_ORIGIN: 'https://gamehub.vercel.app',
      }),
    ).not.toThrow();
  });
});
