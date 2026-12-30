import { API_BASE_URL, buildApiUrl } from './apiConfig';
import { clearStoredToken, getStoredToken, notifyAuthExpired } from './authApi';

/**
 * Service klien Asisten AI Pengisi Draf GAMEHUB.
 * Seluruh pemanggilan AI melewati backend agar API key tetap aman di sisi server.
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

function extractAiErrorMessage(payload, status) {
  if (status === 401) {
    return 'Sesi Anda telah berakhir. Silakan masuk kembali untuk menggunakan Asisten AI.';
  }

  if (status === 429) {
    return 'Batas penggunaan Asisten AI sementara tercapai. Tunggu sebentar lalu coba lagi.';
  }

  if (status === 502 || status === 503) {
    if (
      typeof payload?.message === 'string' &&
      payload.message.trim() &&
      !payload.message.includes('backend/.env')
    ) {
      return payload.message;
    }
    return 'Layanan Asisten AI sedang tidak tersedia untuk sementara. Silakan coba lagi atau isi form secara manual.';
  }

  if (!payload) return 'Gagal menyiapkan draf otomatis. Silakan coba lagi.';
  if (Array.isArray(payload.message)) return payload.message.join(' ');
  if (typeof payload.message === 'string' && payload.message.trim()) return payload.message;
  return 'Gagal menyiapkan draf otomatis. Silakan coba lagi.';
}

export async function generateGameDraft(rawText) {
  const token = getStoredToken();
  const url = buildApiUrl('/ai/game-draft');
  let response;

  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ rawText }),
    });
  } catch {
    throw new Error(
      'Tidak dapat terhubung ke server GAMEHUB. Periksa koneksi internet Anda lalu coba lagi.',
    );
  }

  const payload = await parseJsonSafe(response);
  if (!response.ok) {
    if (response.status === 401 && token) {
      clearStoredToken();
      notifyAuthExpired();
    }
    const error = new Error(extractAiErrorMessage(payload, response.status));
    error.status = response.status;
    error.code = payload?.error || null;
    error.details = Array.isArray(payload?.message) ? payload.message : null;
    throw error;
  }

  return payload;
}

export const aiApi = {
  baseUrl: API_BASE_URL,
  generateGameDraft,
};
