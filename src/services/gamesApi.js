/**
 * Service klien REST API untuk berkomunikasi dengan backend NestJS GAMEHUB.
 * URL diambil dari environment variable VITE_API_URL (default: http://localhost:3001).
 */
const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3001').replace(/\/+$/, '');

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
  if (!payload) return `Permintaan gagal dengan status HTTP ${status}.`;
  if (Array.isArray(payload.message)) return payload.message.join(' ');
  if (typeof payload.message === 'string' && payload.message.trim()) return payload.message;
  return `Permintaan gagal dengan status HTTP ${status}.`;
}

async function request(path, options = {}) {
  const url = `${API_BASE_URL}${path}`;
  let response;

  try {
    response = await fetch(url, {
      headers: {
        Accept: 'application/json',
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers,
      },
      ...options,
    });
  } catch {
    throw new Error(
      `Tidak dapat menghubungi server backend di ${API_BASE_URL}. Pastikan server NestJS aktif.`,
    );
  }

  const payload = await parseJsonSafe(response);
  if (!response.ok) {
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

  getById(id) {
    return request(`/games/${encodeURIComponent(id)}`, { method: 'GET' });
  },

  create(payload) {
    return request('/games', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  update(id, payload) {
    return request(`/games/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
  },

  remove(id) {
    return request(`/games/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },
};
