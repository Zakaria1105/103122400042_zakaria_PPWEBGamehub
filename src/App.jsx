import { useCallback, useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import EnergyRibbon from './components/EnergyRibbon';
import FeaturedGames from './components/FeaturedGames';
import GameCatalog from './components/GameCatalog';
import GameCategories from './components/GameCategories';
import NewReleases from './components/NewReleases';
import ScreenshotGallery from './components/ScreenshotGallery';
import DownloadCenter from './components/DownloadCenter';
import AboutSection from './components/AboutSection';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import Toast from './components/Toast';
import GameDetailsModal from './components/GameDetailsModal';
import GameManagerModal from './components/GameManagerModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import LoginModal from './components/LoginModal';
import ScreenshotLightbox from './components/ScreenshotLightbox';
import { useFavorites } from './hooks/useFavorites';
import { useGames } from './hooks/useGames';
import { initJQueryEffects } from './scripts/jquery-effects';
import { initMotionEngine } from './scripts/motion-engine';

const SORTERS = {
  popularity: (a, b) => (b.popularity ?? 0) - (a.popularity ?? 0),
  rating: (a, b) => (b.rating ?? 0) - (a.rating ?? 0) || (b.popularity ?? 0) - (a.popularity ?? 0),
  newest: (a, b) => (b.releaseISO || '').localeCompare(a.releaseISO || ''),
  oldest: (a, b) => (a.releaseISO || '').localeCompare(b.releaseISO || ''),
  'size-asc': (a, b) => (a.sizeGB ?? 0) - (b.sizeGB ?? 0),
  'size-desc': (a, b) => (b.sizeGB ?? 0) - (a.sizeGB ?? 0),
};

function matchesQuery(game, needle) {
  if (!needle) return true;
  const haystack = [
    game.title,
    game.genreLabel,
    ...(game.genres ?? []),
    game.developer,
    game.publisher,
    game.platform,
    game.description,
    game.shortDescription,
    ...(game.features ?? []),
    String(game.releaseYear ?? ''),
    game.tag,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  return haystack.includes(needle);
}

export default function App() {
  const {
    games,
    loading,
    mutating,
    error,
    backendConnected,
    reload,
    createGame,
    updateGame,
    deleteGame,
  } = useGames();

  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('Semua');
  const [sort, setSort] = useState('popularity');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [lightbox, setLightbox] = useState(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [manageModal, setManageModal] = useState(null); // { mode: 'create' | 'edit', game: null | Game }
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast] = useState(null);

  const validIds = useMemo(() => new Set(games.map((g) => g.id)), [games]);
  const { favoriteSet, count: favoriteCount, toggleFavorite, isFavorite, pruneFavorites } =
    useFavorites(validIds);

  // Efek presentasi jQuery + Motion Engine terinspirasi Huggo (StrictMode-safe cleanup)
  useEffect(() => {
    const disposeJQuery = initJQueryEffects();
    const disposeMotion = initMotionEngine();
    return () => {
      disposeJQuery?.();
      disposeMotion?.();
    };
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const notify = useCallback((message, tone = 'info') => {
    setToast({ id: Date.now(), message, tone });
  }, []);

  const filteredGames = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const list = games.filter((game) => {
      if (favoritesOnly && !favoriteSet.has(game.id)) return false;
      if (genre !== 'Semua' && !(game.genres ?? []).includes(genre)) return false;
      return matchesQuery(game, needle);
    });

    const sorter = SORTERS[sort] ?? SORTERS.popularity;
    return list.sort((a, b) => sorter(a, b) || a.title.localeCompare(b.title));
  }, [games, query, genre, sort, favoritesOnly, favoriteSet]);

  const selectedGame = useMemo(
    () => (selectedId ? games.find((g) => g.id === selectedId) ?? null : null),
    [games, selectedId],
  );

  const scrollToCatalog = useCallback(() => {
    const target = document.getElementById('games');
    if (!target) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  }, []);

  const handleToggleFavorite = useCallback(
    (id) => {
      const game = games.find((g) => g.id === id);
      const wasFavorite = favoriteSet.has(id);
      toggleFavorite(id);
      if (game) {
        notify(
          wasFavorite
            ? `${game.title} dihapus dari favorit.`
            : `${game.title} ditambahkan ke favorit — tersimpan di browser ini.`,
          wasFavorite ? 'info' : 'success',
        );
      }
    },
    [games, favoriteSet, notify, toggleFavorite],
  );

  const handleSelectGenre = useCallback(
    (nextGenre) => {
      setGenre(nextGenre);
      setFavoritesOnly(false);
      scrollToCatalog();
    },
    [scrollToCatalog],
  );

  const handleOpenFavorites = useCallback(() => {
    setFavoritesOnly(true);
    setGenre('Semua');
    setQuery('');
    scrollToCatalog();
  }, [scrollToCatalog]);

  const handleResetFilters = useCallback(() => {
    setQuery('');
    setGenre('Semua');
    setSort('popularity');
    setFavoritesOnly(false);
  }, []);

  const handleOpenLightbox = useCallback((images, index, title) => {
    setLightbox({ images, index, title });
  }, []);

  const handleNavigateLightbox = useCallback((direction) => {
    setLightbox((current) => {
      if (!current) return current;
      const total = current.images.length;
      return { ...current, index: (current.index + direction + total) % total };
    });
  }, []);

  const handleSaveGame = useCallback(
    async (payload) => {
      if (manageModal?.mode === 'edit' && manageModal.game) {
        const updated = await updateGame(manageModal.game.id, payload);
        setManageModal(null);
        notify(`"${updated.title}" berhasil diperbarui melalui PATCH /games/${updated.id}.`, 'success');
      } else {
        const created = await createGame(payload);
        setManageModal(null);
        notify(`"${created.title}" berhasil ditambahkan melalui POST /games.`, 'success');
      }
    },
    [manageModal, createGame, updateGame, notify],
  );

  const handleConfirmDelete = useCallback(async () => {
    if (!deleteTarget) return;
    try {
      const target = deleteTarget;
      await deleteGame(target.id);
      pruneFavorites(target.id);
      if (selectedId === target.id) setSelectedId(null);
      setDeleteTarget(null);
      notify(`"${target.title}" berhasil dihapus melalui DELETE /games/${target.id}.`, 'success');
    } catch (err) {
      notify(err.message || 'Gagal menghapus game dari backend.', 'error');
    }
  }, [deleteTarget, deleteGame, pruneFavorites, selectedId, notify]);

  return (
    <div className="min-h-screen">
      <div className="scroll-progress" id="scroll-progress" aria-hidden="true" />

      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[500] focus:rounded-lg focus:bg-hub-accent focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        href="#main"
      >
        Lewati ke konten
      </a>

      <Navbar
        query={query}
        onQueryChange={setQuery}
        onSearchSubmit={scrollToCatalog}
        favoritesCount={favoriteCount}
        onOpenFavorites={handleOpenFavorites}
        onOpenManage={() => setManageModal({ mode: 'create', game: null })}
        onOpenLogin={() => setLoginOpen(true)}
      />

      <main id="main" tabIndex={-1}>
        <HeroSection
          games={games}
          onOpenGame={setSelectedId}
          onOpenManage={() => setManageModal({ mode: 'create', game: null })}
        />

        <EnergyRibbon />

        <FeaturedGames games={games} onOpenGame={setSelectedId} />

        <div className="section-divider-glow" aria-hidden="true" />

        <GameCatalog
          allGames={games}
          games={filteredGames}
          loading={loading}
          error={error}
          backendConnected={backendConnected}
          onReload={reload}
          query={query}
          onQueryChange={setQuery}
          genre={genre}
          onGenreChange={setGenre}
          sort={sort}
          onSortChange={setSort}
          favoritesOnly={favoritesOnly}
          onToggleFavorites={() => setFavoritesOnly((current) => !current)}
          favoriteCount={favoriteCount}
          isFavorite={isFavorite}
          onToggleFavorite={handleToggleFavorite}
          onOpenGame={setSelectedId}
          onOpenCreate={() => setManageModal({ mode: 'create', game: null })}
          onEditGame={(game) => setManageModal({ mode: 'edit', game })}
          onDeleteGame={(game) => setDeleteTarget(game)}
          onReset={handleResetFilters}
          totalCount={games.length}
        />

        <GameCategories games={games} onSelectGenre={handleSelectGenre} activeGenre={genre} />

        <NewReleases
          games={games}
          onOpenGame={setSelectedId}
          isFavorite={isFavorite}
          onToggleFavorite={handleToggleFavorite}
        />

        <ScreenshotGallery games={games} onOpenLightbox={handleOpenLightbox} />

        <DownloadCenter games={games} />

        <AboutSection />

        <Newsletter notify={notify} />
      </main>

      <Footer onSelectGenre={handleSelectGenre} />

      <BackToTop />

      {selectedGame ? (
        <GameDetailsModal
          key={selectedGame.id}
          game={selectedGame}
          onClose={() => setSelectedId(null)}
          isFavorite={isFavorite(selectedGame.id)}
          onToggleFavorite={handleToggleFavorite}
          onOpenLightbox={handleOpenLightbox}
          onEdit={(game) => setManageModal({ mode: 'edit', game })}
          onDelete={(game) => setDeleteTarget(game)}
        />
      ) : null}

      {manageModal ? (
        <GameManagerModal
          key={manageModal.game?.id || 'new-game'}
          mode={manageModal.mode}
          initialGame={manageModal.game}
          submitting={mutating}
          onSubmit={handleSaveGame}
          onClose={() => setManageModal(null)}
        />
      ) : null}

      {deleteTarget ? (
        <DeleteConfirmModal
          game={deleteTarget}
          deleting={mutating}
          onConfirm={handleConfirmDelete}
          onClose={() => setDeleteTarget(null)}
        />
      ) : null}

      {lightbox ? (
        <ScreenshotLightbox
          key={lightbox.title}
          images={lightbox.images}
          startIndex={lightbox.index}
          title={lightbox.title}
          onClose={() => setLightbox(null)}
          onNavigate={handleNavigateLightbox}
        />
      ) : null}

      {loginOpen ? <LoginModal onClose={() => setLoginOpen(false)} /> : null}

      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
