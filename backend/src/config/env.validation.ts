const PLACEHOLDER_SECRET_REGEX =
  /^(?:YOUR_|CHANGE_ME|REPLACE_|PLACEHOLDER|EXAMPLE|INSERT_|PUT_YOUR)/i;

const PLACEHOLDER_DB_PASSWORD_REGEX = /YOUR_PASSWORD|CHANGE_ME|PLACEHOLDER/i;

/**
 * Mem-parse daftar origin CORS yang dipisahkan koma dari env `CORS_ORIGIN`.
 * Melakukan trimming spasi dan menghapus trailing slash agar pencocokan origin
 * lintas domain di production (mis. Vercel <-> Render) akurat tanpa CORS error.
 */
export function parseCorsOrigins(
  rawOrigin = process.env.CORS_ORIGIN,
  nodeEnv = process.env.NODE_ENV,
): string[] {
  const fallback =
    nodeEnv === 'production'
      ? ''
      : 'http://localhost:5173,http://127.0.0.1:5173';

  return (rawOrigin ?? fallback)
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);
}

/**
 * Mengambil nilai PORT dari environment variable dengan default aman 3001.
 */
export function resolveServerPort(rawPort = process.env.PORT): number {
  const parsed = Number(rawPort ?? 3001);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    throw new Error(
      `[ENV ERROR] Nilai PORT tidak valid ("${rawPort}"). Gunakan bilangan bulat antara 1–65535.`,
    );
  }
  return parsed;
}

/**
 * Validasi fail-fast saat startup untuk mode `NODE_ENV=production`.
 * Mencegah server menyala dengan secret/koneksi database kosong atau placeholder.
 */
export function validateProductionEnv(
  env: NodeJS.ProcessEnv = process.env,
): void {
  if (env.NODE_ENV !== 'production') {
    return;
  }

  const errors: string[] = [];

  const databaseUrl = (env.DATABASE_URL || '').trim();
  if (!databaseUrl) {
    errors.push('DATABASE_URL wajib diisi pada mode production.');
  } else if (PLACEHOLDER_DB_PASSWORD_REGEX.test(databaseUrl)) {
    errors.push('DATABASE_URL masih berisi nilai placeholder. Ganti dengan connection string database production.');
  }

  const jwtSecret = (env.JWT_SECRET || '').trim();
  if (!jwtSecret) {
    errors.push('JWT_SECRET wajib diisi pada mode production (tidak boleh memakai fallback hard-coded).');
  } else if (PLACEHOLDER_SECRET_REGEX.test(jwtSecret) || jwtSecret.length < 16) {
    errors.push(
      'JWT_SECRET pada production harus berupa secret acak minimal 16 karakter dan bukan nilai placeholder.',
    );
  }

  const corsOrigins = parseCorsOrigins(env.CORS_ORIGIN, 'production');
  if (corsOrigins.length === 0) {
    errors.push(
      'CORS_ORIGIN wajib diisi pada mode production (contoh: https://gamehub.vercel.app).',
    );
  }

  if (errors.length > 0) {
    throw new Error(
      `[FATAL CONFIG] Server backend gagal dijalankan di mode production karena konfigurasi env belum lengkap:\n- ${errors.join('\n- ')}`,
    );
  }
}
