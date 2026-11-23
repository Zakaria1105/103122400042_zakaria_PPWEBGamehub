import { useCallback, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'gamehub:favorites:v1';

function readFavorites() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return [...new Set(parsed.filter((id) => typeof id === 'string' && id.trim().length > 0))];
  } catch {
    return [];
  }
}

/**
 * Menyimpan daftar favorit di localStorage.
 * Mendukung ID dinamis dari backend NestJS dan membersihkan ID yang sudah dihapus.
 */
export function useFavorites(validIds = null) {
  const [favorites, setFavorites] = useState(() => readFavorites());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Diamkan bila localStorage diblokir mode privat.
    }
  }, [favorites]);

  useEffect(() => {
    const sync = (event) => {
      if (event.key === STORAGE_KEY) setFavorites(readFavorites());
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const pruneFavorites = useCallback((removedId) => {
    setFavorites((current) => current.filter((item) => item !== removedId));
  }, []);

  const toggleFavorite = useCallback((id) => {
    if (!id || typeof id !== 'string') return false;
    let added = false;
    setFavorites((current) => {
      if (current.includes(id)) {
        added = false;
        return current.filter((item) => item !== id);
      }
      added = true;
      return [...current, id];
    });
    return added;
  }, []);

  const activeFavorites = useMemo(() => {
    if (!validIds || validIds.size === 0) return favorites;
    return favorites.filter((id) => validIds.has(id));
  }, [favorites, validIds]);

  const favoriteSet = useMemo(() => new Set(activeFavorites), [activeFavorites]);

  const isFavorite = useCallback((id) => favoriteSet.has(id), [favoriteSet]);

  return {
    favorites: activeFavorites,
    favoriteSet,
    count: activeFavorites.length,
    toggleFavorite,
    isFavorite,
    pruneFavorites,
  };
}
