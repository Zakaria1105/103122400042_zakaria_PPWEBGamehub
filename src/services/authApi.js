import { API_BASE_URL, buildApiUrl } from './apiConfig';

/**
 * Service autentikasi akun GAMEHUB.
 * Mengelola penyimpanan sesi dan pengiriman kredensial ke API.
 */
const TOKEN_STORAGE_KEY = 'gamehub:auth:token';
export const AUTH_EXPIRED_EVENT = 'gamehub:auth-expired';

export function getStoredToken() {
  try {
    return (
      window.localStorage.getItem(TOKEN_STORAGE_KEY) ||
      window.sessionStorage.getItem(TOKEN_STORAGE_KEY) ||
      ''
    );
  } catch {
    return '';
  }
}

export function setStoredToken(token, remember = true) {
  try {
    if (!token) {
      clearStoredToken();
      return;
    }
    if (remember) {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
      window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    } else {
      window.sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Abaikan jika browser memblokir Web Storage
  }
}

export function clearStoredToken() {
  try {
    window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {
    // Abaikan jika browser memblokir Web Storage
  }
}

export function notifyAuthExpired() {
  try {
    window.dispatchEvent(new CustomEvent(AUTH_EXPIRED_EVENT));
  } catch {
    // Abaikan pada lingkungan non-browser
  }
}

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
  if (status === 429) {
    if (typeof payload?.message === 'string' && !payload.message.includes('ThrottlerException')) {
      return payload.message;
    }
    return 'Terlalu banyak percobaan dalam waktu singkat. Tunggu 1 menit lalu coba lagi.';
  }
  if (!payload) return 'Permintaan tidak dapat diproses saat ini. Silakan coba lagi.';
  if (Array.isArray(payload.message)) return payload.message.join(' ');
  if (typeof payload.message === 'string' && payload.message.trim()) return payload.message;
  return 'Permintaan tidak dapat diproses saat ini. Silakan coba lagi.';
}

async function authRequest(path, options = {}) {
  const { withAuth = false, tokenOverride = '', ...fetchOptions } = options;
  const token = tokenOverride || (withAuth ? getStoredToken() : '');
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

export const authApi = {
  baseUrl: API_BASE_URL,

  register({ name, email, password }) {
    return authRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
  },

  login({ email, password }) {
    return authRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  getMe(tokenOverride = '') {
    return authRequest('/auth/me', {
      method: 'GET',
      withAuth: true,
      tokenOverride,
    });
  },

  getProfile(tokenOverride = '') {
    return this.getMe(tokenOverride);
  },
};
