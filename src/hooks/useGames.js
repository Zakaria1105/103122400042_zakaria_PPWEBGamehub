import { useCallback, useEffect, useMemo, useState } from 'react';
import { gamesApi } from '../services/gamesApi';
import { computeFallbackStats, normalizeGame } from '../utils/catalogHelpers';

/**
 * Hook pengelolaan data katalog game & statistik real-time dari backend NestJS.
 * Memuat GET /games & GET /games/stats secara paralel, serta menyinkronkan ulang
 * daftar game dan statistik setiap kali terjadi operasi Tambah, Edit, atau Hapus.
 */
export function useGames() {
  const [games, setGames] = useState([]);
  const [remoteStats, setRemoteStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mutating, setMutating] = useState(false);
  const [error, setError] = useState('');
  const [backendConnected, setBackendConnected] = useState(false);

  const refreshStats = useCallback(async () => {
    try {
      const nextStats = await gamesApi.getStats();
      if (nextStats && typeof nextStats === 'object') {
        setRemoteStats(nextStats);
      }
      return nextStats;
    } catch {
      return null;
    }
  }, []);

  const loadGames = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [gamesResult, statsResult] = await Promise.allSettled([
        gamesApi.getAll(),
        gamesApi.getStats(),
      ]);

      if (gamesResult.status === 'rejected') {
        throw gamesResult.reason;
      }

      const rawList = Array.isArray(gamesResult.value) ? gamesResult.value : [];
      const normalized = rawList.map(normalizeGame).filter(Boolean);
      setGames(normalized);
      setBackendConnected(true);

      if (statsResult.status === 'fulfilled' && statsResult.value) {
        setRemoteStats(statsResult.value);
      } else {
        setRemoteStats(null);
      }
    } catch (err) {
      setBackendConnected(false);
      setError(err.message || 'Gagal memuat katalog game dari backend.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadGames();
  }, [loadGames]);

  const stats = useMemo(() => {
    const fallback = computeFallbackStats(games);
    if (!remoteStats) return fallback;
    return {
      ...fallback,
      ...remoteStats,
      byGenre:
        remoteStats.byGenre && typeof remoteStats.byGenre === 'object'
          ? remoteStats.byGenre
          : fallback.byGenre,
    };
  }, [games, remoteStats]);

  const createGame = useCallback(
    async (payload) => {
      setMutating(true);
      try {
        const createdRaw = await gamesApi.create(payload);
        const created = normalizeGame(createdRaw);
        setGames((current) => [created, ...current.filter((item) => item.id !== created.id)]);
        setBackendConnected(true);
        setError('');
        void refreshStats();
        return created;
      } finally {
        setMutating(false);
      }
    },
    [refreshStats],
  );

  const updateGame = useCallback(
    async (id, payload) => {
      setMutating(true);
      try {
        const updatedRaw = await gamesApi.update(id, payload);
        const updated = normalizeGame(updatedRaw);
        setGames((current) => current.map((item) => (item.id === id ? updated : item)));
        setBackendConnected(true);
        void refreshStats();
        return updated;
      } finally {
        setMutating(false);
      }
    },
    [refreshStats],
  );

  const deleteGame = useCallback(
    async (id) => {
      setMutating(true);
      try {
        const result = await gamesApi.remove(id);
        setGames((current) => current.filter((item) => item.id !== id));
        setBackendConnected(true);
        void refreshStats();
        return result;
      } finally {
        setMutating(false);
      }
    },
    [refreshStats],
  );

  return {
    games,
    stats,
    loading,
    mutating,
    error,
    backendConnected,
    reload: loadGames,
    refreshStats,
    createGame,
    updateGame,
    deleteGame,
  };
}
