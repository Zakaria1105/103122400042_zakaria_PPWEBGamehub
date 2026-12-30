import { useCallback, useEffect, useState } from 'react';
import {
  AUTH_EXPIRED_EVENT,
  authApi,
  clearStoredToken,
  getStoredToken,
  setStoredToken,
} from '../services/authApi';

/**
 * Hook pengelolaan autentikasi JWT GAMEHUB.
 * Memverifikasi token tersimpan lewat GET /auth/me (Authorization: Bearer <token>)
 * serta menyediakan aksi login, register, logout, dan refreshProfile.
 */
export function useAuth() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => getStoredToken());
  const [loading, setLoading] = useState(() => Boolean(getStoredToken()));

  const refreshProfile = useCallback(async (overrideToken = '') => {
    const activeToken = overrideToken || getStoredToken();
    if (!activeToken) {
      setUser(null);
      setToken('');
      setLoading(false);
      return null;
    }

    setLoading(true);
    try {
      const profile = await authApi.getMe(activeToken);
      setUser(profile);
      setToken(activeToken);
      return profile;
    } catch (err) {
      if (err?.status === 401) {
        clearStoredToken();
        setUser(null);
        setToken('');
      }
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const initialToken = getStoredToken();
    if (!initialToken) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    authApi
      .getMe(initialToken)
      .then((profile) => {
        if (cancelled) return;
        setUser(profile);
        setToken(initialToken);
      })
      .catch(() => {
        if (cancelled) return;
        clearStoredToken();
        setUser(null);
        setToken('');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const onExpired = () => {
      setUser(null);
      setToken('');
    };
    window.addEventListener(AUTH_EXPIRED_EVENT, onExpired);
    return () => window.removeEventListener(AUTH_EXPIRED_EVENT, onExpired);
  }, []);

  const login = useCallback(async ({ email, password, remember = true }) => {
    const response = await authApi.login({ email, password });
    setStoredToken(response.accessToken, remember);
    setToken(response.accessToken);
    setUser(response.user);
    return response;
  }, []);

  const register = useCallback(async ({ name, email, password, remember = true }) => {
    const response = await authApi.register({ name, email, password });
    if (response.accessToken) {
      setStoredToken(response.accessToken, remember);
      setToken(response.accessToken);
      setUser(response.user);
    }
    return response;
  }, []);

  const logout = useCallback(() => {
    clearStoredToken();
    setUser(null);
    setToken('');
  }, []);

  return {
    user,
    token,
    loading,
    isAuthenticated: Boolean(user && token),
    login,
    register,
    logout,
    refreshProfile,
  };
}
