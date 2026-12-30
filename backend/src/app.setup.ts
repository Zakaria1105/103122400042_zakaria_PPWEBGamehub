import { INestApplication, ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import { parseCorsOrigins } from './config/env.validation';

/**
 * Konfigurasi keamanan dasar, trust proxy, CORS lintas origin, dan global ValidationPipe.
 * Dipakai bersama oleh main.ts dan E2E test agar pipeline keamanan identik di lokal & production.
 */
export function applyAppSetup(app: INestApplication): void {
  // Aktifkan trust proxy agar @nestjs/throttler membaca IP klien asli di balik Render/Railway proxy
  const httpInstance = app.getHttpAdapter()?.getInstance?.();
  if (httpInstance && typeof httpInstance.set === 'function') {
    httpInstance.set('trust proxy', 1);
  }

  // Security Headers (Helmet) — mitigasi XSS, clickjacking, MIME sniffing, dll.
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'"],
          objectSrc: ["'none'"],
          frameAncestors: ["'none'"],
        },
      },
      crossOriginResourcePolicy: { policy: 'cross-origin' },
      xFrameOptions: { action: 'deny' },
    }),
  );

  // Explicit CORS Origin Allowlist (mendukung multi-origin dipisah koma, trim spasi & trailing slash)
  const allowedOrigins = parseCorsOrigins(process.env.CORS_ORIGIN, process.env.NODE_ENV);

  app.enableCors({
    origin: (
      origin: string | undefined,
      callback: (err: Error | null, allow?: boolean) => void,
    ) => {
      // Izinkan request non-browser (health check, curl, server-to-server) tanpa header Origin
      if (!origin) {
        return callback(null, true);
      }

      const normalized = origin.trim().replace(/\/+$/, '');
      if (allowedOrigins.includes(normalized)) {
        return callback(null, true);
      }

      return callback(
        new Error(`Origin "${origin}" tidak diizinkan oleh kebijakan CORS GAMEHUB.`),
        false,
      );
    },
    methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Accept', 'Authorization'],
    credentials: true,
    exposedHeaders: [
      'X-RateLimit-Limit',
      'X-RateLimit-Remaining',
      'X-RateLimit-Reset',
      'Retry-After',
    ],
  });

  // Strict DTO ValidationPipe — menolak field tak dikenal & memvalidasi tipe input
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  app.enableShutdownHooks();
}

export const configureApp = applyAppSetup;
