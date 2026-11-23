import { useCallback, useEffect, useState } from 'react';
import { gamesApi } from '../services/gamesApi';

/**
 * Hook pengelolaan data game dari backend NestJS.
 * Memuat daftar game lewat GET /games serta menyediakan aksi create, update, dan remove
 * yang langsung memperbarui tampilan tanpa reload halaman.
 */
export function useGames() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mutating, setMutating] = useState(false);
  const [error, setError] = useState('');
  const [backendConnected, setBackendConnected] = useState(false);

  const loadGames = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await gamesApi.getAll();
      setGames(Array.isArray(data) ? data : []);
      setBackendConnected(true);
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

  const createGame = useCallback(async (payload) => {
    setMutating(true);
    try {
      const created = await gamesApi.create(payload);
      setGames((current) => [created, ...current]);
      setBackendConnected(true);
      setError('');
      return created;
    } finally {
      setMutating(false);
    }
  }, []);

  const updateGame = useCallback(async (id, payload) => {
    setMutating(true);
    try {
      const updated = await gamesApi.update(id, payload);
      setGames((current) => current.map((item) => (item.id === id ? updated : item)));
      setBackendConnected(true);
      return updated;
    } finally {
      setMutating(false);
    }
  }, []);

  const deleteGame = useCallback(async (id) => {
    setMutating(true);
    try {
      const result = await gamesApi.remove(id);
      setGames((current) => current.filter((item) => item.id !== id));
      setBackendConnected(true);
      return result;
    } finally {
      setMutating(false);
    }
  }, []);

  return {
    games,
    loading,
    mutating,
    error,
    backendConnected,
    reload: loadGames,
    createGame,
    updateGame,
    deleteGame,
  };
}
