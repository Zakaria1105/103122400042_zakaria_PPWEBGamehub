import { API_BASE_URL, buildApiUrl } from './apiConfig';
import { clearStoredToken, getStoredToken, notifyAuthExpired } from './authApi';

/**
 * Service klien katalog game GAMEHUB.
 * Endpoint baca (GET) bersifat publik, sedangkan endpoint mutasi (POST/PATCH/DELETE)
 * otomatis melampirkan header Authorization: Bearer <token>.
 */
async function parseJsonSafe(response) {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return { message: text };
  }
}

function extractErrorMessage(payload, status) {
  if (status === 401) {
    return 'Sesi Anda belum aktif atau telah berakhir. Silakan masuk terlebih dahulu.';
  }
  if (status === 429) {
    return 'Terlalu banyak permintaan dalam waktu singkat. Coba lagi beberapa saat.';
  }
  if (!payload) return 'Gagal memproses permintaan. Silakan coba lagi.';
  if (Array.isArray(payload.message)) return payload.message.join(' ');
  if (typeof payload.message === 'string' && payload.message.trim()) return payload.message;
  return 'Gagal memproses permintaan. Silakan coba lagi.';
}

async function request(path, options = {}) {
  const { withAuth = false, ...fetchOptions } = options;
  const token = withAuth ? getStoredToken() : '';
  const url = buildApiUrl(path);
  let response;

  try {
    response = await fetch(url, {
      ...fetchOptions,
      headers: {
        Accept: 'application/json',
        ...(fetchOptions.body ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...fetchOptions.headers,
      },
    });
  } catch {
    throw new Error(
      'Tidak dapat terhubung ke server GAMEHUB. Periksa koneksi internet Anda lalu coba lagi.',
    );
  }

  const payload = await parseJsonSafe(response);
  if (!response.ok) {
    if (response.status === 401 && withAuth && token) {
      clearStoredToken();
      notifyAuthExpired();
    }
    const error = new Error(extractErrorMessage(payload, response.status));
    error.status = response.status;
    error.details = Array.isArray(payload?.message) ? payload.message : null;
    throw error;
  }

  return payload;
}

export const gamesApi = {
  baseUrl: API_BASE_URL,

  getAll() {
    return request('/games', { method: 'GET' });
  },

  getStats() {
    return request('/games/stats', { method: 'GET' });
  },

  getById(id) {
    return request(`/games/${encodeURIComponent(id)}`, { method: 'GET' });
  },

  create(payload) {
    return request('/games', {
      method: 'POST',
      withAuth: true,
      body: JSON.stringify(payload),
    });
  },

  update(id, payload) {
    return request(`/games/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      withAuth: true,
      body: JSON.stringify(payload),
    });
  },

  remove(id) {
    return request(`/games/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      withAuth: true,
    });
  },
};
