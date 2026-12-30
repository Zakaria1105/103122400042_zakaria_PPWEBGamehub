import { GENRES } from '../data/games.js';

export const QUICK_FILTERS = [
  { id: 'all', label: 'Semua' },
  { id: 'new', label: 'Rilis Baru' },
  { id: 'featured', label: 'Unggulan' },
  { id: 'top-rated', label: 'Rating Tertinggi' },
  { id: 'favorites', label: 'Favorit' },
];

const KNOWN_GENRE_MAP = new Map(GENRES.map((item) => [item.id.toLowerCase(), item.id]));

/**
 * Menormalkan data game dari backend/AI agar field opsional yang kosong
 * tidak pernah menimbulkan error saat render, filter, atau sorting.
 */
export function normalizeGame(raw) {
  if (!raw || typeof raw !== 'object') return null;

  const rawGenres = Array.isArray(raw.genres)
    ? raw.genres
    : typeof raw.genres === 'string'
      ? raw.genres.split(/[,/|]+/)
      : [];

  const cleanGenres = rawGenres
    .map((item) => String(item || '').trim())
    .filter(Boolean);

  const genreLabel =
    (typeof raw.genreLabel === 'string' && raw.genreLabel.trim()) ||
    cleanGenres.slice(0, 2).join(' · ') ||
    'PC Game';

  const ratingNum = Number(raw.rating);
  const safeRating = Number.isFinite(ratingNum) ? Math.min(5, Math.max(0, ratingNum)) : 0;

  const sizeNum = Number(raw.sizeGB);
  const safeSizeGB = Number.isFinite(sizeNum) && sizeNum > 0 ? sizeNum : 0;

  const popularityNum = Number(raw.popularity);
  const safePopularity = Number.isFinite(popularityNum) ? popularityNum : 0;

  const releaseISO = typeof raw.releaseISO === 'string' ? raw.releaseISO.trim() : '';
  const parsedYear = Number(raw.releaseYear);
  const releaseYear = Number.isFinite(parsedYear) && parsedYear > 1900
    ? parsedYear
    : releaseISO
      ? Number(releaseISO.slice(0, 4)) || 0
      : 0;

  const description = typeof raw.description === 'string' ? raw.description.trim() : '';
  const shortDescription =
    (typeof raw.shortDescription === 'string' && raw.shortDescription.trim()) ||
    (description.length > 130 ? `${description.slice(0, 127).trim()}…` : description) ||
    'Deskripsi game PC pada katalog GAMEHUB.';

  const screenshots = Array.isArray(raw.screenshots)
    ? raw.screenshots.filter((item) => item && typeof item.src === 'string' && item.src.trim())
    : [];

  return {
    ...raw,
    id: String(raw.id || ''),
    title: (typeof raw.title === 'string' && raw.title.trim()) || 'Untitled Game',
    tagline: typeof raw.tagline === 'string' ? raw.tagline.trim() : '',
    genres: cleanGenres,
    genreLabel,
    cover: typeof raw.cover === 'string' ? raw.cover.trim() : '',
    banner: typeof raw.banner === 'string' ? raw.banner.trim() : '',
    capsule: typeof raw.capsule === 'string' ? raw.capsule.trim() : '',
    screenshots,
    description,
    shortDescription,
    features: Array.isArray(raw.features) ? raw.features.filter(Boolean) : [],
    developer: (typeof raw.developer === 'string' && raw.developer.trim()) || 'Studio Independen',
    publisher:
      (typeof raw.publisher === 'string' && raw.publisher.trim()) ||
      (typeof raw.developer === 'string' && raw.developer.trim()) ||
      'Studio Independen',
    releaseDate:
      (typeof raw.releaseDate === 'string' && raw.releaseDate.trim()) || releaseISO || 'TBA',
    releaseISO,
    releaseYear,
    platform: (typeof raw.platform === 'string' && raw.platform.trim()) || 'Windows PC',
    rating: safeRating,
    ratingSource:
      (typeof raw.ratingSource === 'string' && raw.ratingSource.trim()) || 'Editorial GAMEHUB',
    popularity: safePopularity,
    sizeGB: safeSizeGB,
    sizeLabel:
      (typeof raw.sizeLabel === 'string' && raw.sizeLabel.trim()) ||
      (safeSizeGB > 0 ? `± ${safeSizeGB} GB` : 'N/A'),
    tag: typeof raw.tag === 'string' && raw.tag.trim() ? raw.tag.trim().toUpperCase() : null,
    isNew: Boolean(raw.isNew),
    isFeatured: Boolean(raw.isFeatured),
  };
}

/**
 * Mengambil daftar genre normal dari sebuah game (menggabungkan genres[] & genreLabel)
 * untuk keperluan tampilan badge dan pencocokan yang konsisten.
 */
export function getGameGenres(game) {
  if (!game) return [];
  const collected = [];

  if (Array.isArray(game.genres)) {
    for (const entry of game.genres) {
      const cleaned = String(entry || '').trim();
      if (!cleaned) continue;
      const canonical = KNOWN_GENRE_MAP.get(cleaned.toLowerCase()) || cleaned;
      if (!collected.some((existing) => existing.toLowerCase() === canonical.toLowerCase())) {
        collected.push(canonical);
      }
    }
  }

  if (collected.length === 0 && typeof game.genreLabel === 'string' && game.genreLabel.trim()) {
    const labelLower = game.genreLabel.toLowerCase();
    for (const item of GENRES) {
      if (labelLower.includes(item.id.toLowerCase())) {
        collected.push(item.id);
      }
    }
    if (collected.length === 0) {
      collected.push(game.genreLabel.trim());
    }
  }

  return collected;
}

/**
 * Pencocokan genre case-insensitive pada array `genres` maupun string `genreLabel`.
 */
export function matchesGenre(game, selectedGenre) {
  if (!selectedGenre || selectedGenre === 'Semua') return true;
  if (!game) return false;

  const target = String(selectedGenre).trim().toLowerCase();
  if (!target || target === 'semua') return true;

  if (Array.isArray(game.genres)) {
    const foundInArray = game.genres.some((entry) => {
      const normalized = String(entry || '').trim().toLowerCase();
      return normalized === target || normalized.includes(target);
    });
    if (foundInArray) return true;
  }

  if (typeof game.genreLabel === 'string' && game.genreLabel.trim()) {
    const normalizedLabel = game.genreLabel.toLowerCase();
    if (normalizedLabel.includes(target)) return true;
  }

  return false;
}

/**
 * Pencarian case-insensitive yang aman terhadap field kosong (judul, tagline,
 * developer, publisher, genre, platform, deskripsi, fitur, tahun rilis, tag).
 */
export function matchesSearchQuery(game, rawQuery) {
  const needle = String(rawQuery || '').trim().toLowerCase();
  if (!needle) return true;
  if (!game) return false;

  const haystack = [
    game.title,
    game.tagline,
    game.genreLabel,
    ...(Array.isArray(game.genres) ? game.genres : []),
    game.developer,
    game.publisher,
    game.platform,
    game.description,
    game.shortDescription,
    ...(Array.isArray(game.features) ? game.features : []),
    game.releaseYear ? String(game.releaseYear) : '',
    game.releaseDate,
    game.tag,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  return haystack.includes(needle);
}

/**
 * Quick-filter tab katalog (`all`, `new`, `featured`, `top-rated`, `favorites`).
 */
export function matchesQuickFilter(game, quickFilter, favoriteSet) {
  if (!game) return false;
  switch (quickFilter) {
    case 'new':
      return Boolean(game.isNew) || Number(game.releaseYear || 0) >= 2024;
    case 'featured':
      return Boolean(game.isFeatured);
    case 'top-rated':
      return Number(game.rating || 0) >= 4.7;
    case 'favorites':
      return Boolean(favoriteSet?.has(game.id));
    case 'all':
    default:
      return true;
  }
}

/**
 * Menghitung jumlah game per genre secara akurat menggunakan `matchesGenre`.
 */
export function countGamesByGenre(games = []) {
  const counts = {};
  for (const item of GENRES) {
    counts[item.id] = 0;
  }
  for (const game of games) {
    for (const item of GENRES) {
      if (matchesGenre(game, item.id)) {
        counts[item.id] += 1;
      }
    }
  }
  return counts;
}

const SORTERS = {
  popularity: (a, b) => (b.popularity ?? 0) - (a.popularity ?? 0),
  rating: (a, b) => (b.rating ?? 0) - (a.rating ?? 0) || (b.popularity ?? 0) - (a.popularity ?? 0),
  newest: (a, b) => (b.releaseISO || '').localeCompare(a.releaseISO || ''),
  'title-asc': (a, b) => (a.title || '').localeCompare(b.title || '', 'id', { sensitivity: 'base' }),
  oldest: (a, b) => (a.releaseISO || '').localeCompare(b.releaseISO || ''),
  'size-asc': (a, b) => (a.sizeGB ?? 0) - (b.sizeGB ?? 0),
  'size-desc': (a, b) => (b.sizeGB ?? 0) - (a.sizeGB ?? 0),
};

export function sortGames(games = [], sortKey = 'popularity') {
  const sorter = SORTERS[sortKey] ?? SORTERS.popularity;
  return [...games].sort(
    (a, b) =>
      sorter(a, b) ||
      (a.title || '').localeCompare(b.title || '', 'id', { sensitivity: 'base' }),
  );
}

/**
 * Menghitung statistik fallback lokal jika endpoint /games/stats sedang memuat.
 */
export function computeFallbackStats(games = []) {
  const totalGames = games.length;
  const featuredCount = games.filter((g) => g.isFeatured).length;
  const newReleasesCount = games.filter((g) => g.isNew).length;
  const ratingSum = games.reduce((sum, g) => sum + Number(g.rating || 0), 0);
  const totalSizeGB = games.reduce((sum, g) => sum + Number(g.sizeGB || 0), 0);
  const byGenre = countGamesByGenre(games);

  return {
    totalGames,
    featuredCount,
    newReleasesCount,
    averageRating: totalGames > 0 ? Number((ratingSum / totalGames).toFixed(2)) : 0,
    totalSizeGB: Number(totalSizeGB.toFixed(1)),
    byGenre,
  };
}
