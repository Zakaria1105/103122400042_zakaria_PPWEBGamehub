/**
 * Konfigurasi terpusat base URL API frontend GAMEHUB.
 * - Production: WAJIB membaca `import.meta.env.VITE_API_BASE_URL` (tanpa fallback localhost).
 * - Development lokal: fallback ke `http://localhost:3001` bila env belum disetel.
 * - Trailing slash dinormalisasi agar penggabungan path selalu konsisten.
 */
function resolveApiBaseUrl() {
  const configured = (
    import.meta.env.VITE_API_BASE_URL ||
    import.meta.env.VITE_API_URL ||
    ''
  ).trim();

  if (configured) {
    return configured.replace(/\/+$/, '');
  }

  if (import.meta.env.DEV) {
    return 'http://localhost:3001';
  }

  console.error(
    '[GAMEHUB] Konfigurasi VITE_API_BASE_URL belum disetel untuk build production.',
  );
  return '';
}

export const API_BASE_URL = resolveApiBaseUrl();

export function buildApiUrl(path) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  if (!API_BASE_URL) {
    throw new Error(
      'Konfigurasi server belum lengkap. Silakan hubungi pengelola layanan.',
    );
  }
  return `${API_BASE_URL}${normalizedPath}`;
}
