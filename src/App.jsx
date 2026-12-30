import { useCallback, useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import EnergyRibbon from './components/EnergyRibbon';
import StatsStrip from './components/StatsStrip';
import StoreHighlights from './components/StoreHighlights';
import GameCategories from './components/GameCategories';
import GameCatalog from './components/GameCatalog';
import ScreenshotGallery from './components/ScreenshotGallery';
import DownloadCenter from './components/DownloadCenter';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import Toast from './components/Toast';
import GameDetailsModal from './components/GameDetailsModal';
import GameManagerModal from './components/GameManagerModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import LoginModal from './components/LoginModal';
import ScreenshotLightbox from './components/ScreenshotLightbox';
import { useAuth } from './hooks/useAuth';
import { useFavorites } from './hooks/useFavorites';
import { useGames } from './hooks/useGames';
import { initJQueryEffects } from './scripts/jquery-effects';
import { initMotionEngine } from './scripts/motion-engine';
import {
  matchesGenre,
  matchesQuickFilter,
  matchesSearchQuery,
  sortGames,
} from './utils/catalogHelpers';

export default function App() {
  const {
    games,
    stats,
    loading,
    mutating,
    error,
    backendConnected,
    reload,
    createGame,
    updateGame,
    deleteGame,
  } = useGames();

  const {
    user,
    isAuthenticated,
    login,
    register,
    logout,
    refreshProfile,
  } = useAuth();

  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('Semua');
  const [quickFilter, setQuickFilter] = useState('all'); // 'all' | 'new' | 'featured' | 'top-rated' | 'favorites'
  const [sort, setSort] = useState('popularity');
  const [selectedId, setSelectedId] = useState(null);
  const [lightbox, setLightbox] = useState(null);
  const [authModal, setAuthModal] = useState(null);
  const [manageModal, setManageModal] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast] = useState(null);

  const validIds = useMemo(() => new Set(games.map((g) => g.id)), [games]);
  const { favoriteSet, count: favoriteCount, toggleFavorite, isFavorite, pruneFavorites } =
    useFavorites(validIds);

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

  const openAuthModal = useCallback((options = {}) => {
    setAuthModal({
      mode: options.mode || 'login',
      reason: options.reason || '',
      pendingAction: options.pendingAction || null,
    });
  }, []);

  const requireAuth = useCallback(
    (action, reason) => {
      if (isAuthenticated) {
        action();
        return;
      }
      notify('Masuk terlebih dahulu untuk mengelola katalog game.', 'info');
      openAuthModal({
        mode: 'login',
        reason,
        pendingAction: action,
      });
    },
    [isAuthenticated, notify, openAuthModal],
  );

  const handleOpenCreate = useCallback(() => {
    requireAuth(
      () => setManageModal({ mode: 'create', game: null }),
      'Masuk ke akun GAMEHUB untuk menambahkan game baru ke katalog.',
    );
  }, [requireAuth]);

  const handleOpenEdit = useCallback(
    (game) => {
      requireAuth(
        () => setManageModal({ mode: 'edit', game }),
        `Masuk ke akun GAMEHUB untuk menyunting "${game.title}".`,
      );
    },
    [requireAuth],
  );

  const handleOpenDelete = useCallback(
    (game) => {
      requireAuth(
        () => setDeleteTarget(game),
        `Masuk ke akun GAMEHUB untuk menghapus "${game.title}" dari katalog.`,
      );
    },
    [requireAuth],
  );

  const handleAuthSuccess = useCallback(
    (response, mode) => {
      const pending = authModal?.pendingAction;
      setAuthModal(null);
      const displayName = response?.user?.name || 'Pengguna';
      notify(
        mode === 'register'
          ? `Akun ${displayName} berhasil dibuat. Selamat datang di GAMEHUB!`
          : `Selamat datang kembali, ${displayName}!`,
        'success',
      );
      if (typeof pending === 'function') {
        pending();
      }
    },
    [authModal, notify],
  );

  const handleLogout = useCallback(() => {
    logout();
    setManageModal(null);
    setDeleteTarget(null);
    notify('Anda telah keluar dari akun GAMEHUB.', 'info');
  }, [logout, notify]);

  const filteredGames = useMemo(() => {
    const matched = games.filter(
      (game) =>
        matchesQuickFilter(game, quickFilter, favoriteSet) &&
        matchesGenre(game, genre) &&
        matchesSearchQuery(game, query),
    );
    return sortGames(matched, sort);
  }, [games, query, genre, quickFilter, sort, favoriteSet]);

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
      setQuickFilter('all');
      scrollToCatalog();
    },
    [scrollToCatalog],
  );

  const handleSelectQuickFilter = useCallback(
    (nextTab, nextSort = null) => {
      setQuickFilter(nextTab);
      if (nextTab === 'new') setSort('newest');
      else if (nextTab === 'top-rated') setSort('rating');
      else if (nextSort) setSort(nextSort);
      scrollToCatalog();
    },
    [scrollToCatalog],
  );

  const handleOpenFavorites = useCallback(() => {
    setQuickFilter('favorites');
    setGenre('Semua');
    setQuery('');
    scrollToCatalog();
  }, [scrollToCatalog]);

  const handleResetFilters = useCallback(() => {
    setQuery('');
    setGenre('Semua');
    setQuickFilter('all');
    setSort('popularity');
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
      try {
        if (manageModal?.mode === 'edit' && manageModal.game) {
          const updated = await updateGame(manageModal.game.id, payload);
          setManageModal(null);
          notify(`"${updated.title}" berhasil diperbarui.`, 'success');
        } else {
          const created = await createGame(payload);
          setManageModal(null);
          setQuery('');
          setGenre('Semua');
          setQuickFilter('all');
          notify(`"${created.title}" berhasil ditambahkan ke katalog.`, 'success');
          scrollToCatalog();
        }
      } catch (err) {
        if (err?.status === 401) {
          setManageModal(null);
          notify(err.message || 'Sesi Anda telah berakhir. Silakan masuk kembali.', 'error');
          openAuthModal({
            mode: 'login',
            reason: 'Sesi Anda telah berakhir. Silakan masuk kembali untuk melanjutkan.',
          });
          return;
        }
        throw err;
      }
    },
    [manageModal, createGame, updateGame, notify, openAuthModal, scrollToCatalog],
  );

  const handleConfirmDelete = useCallback(async () => {
    if (!deleteTarget) return;
    try {
      const target = deleteTarget;
      await deleteGame(target.id);
      pruneFavorites(target.id);
      if (selectedId === target.id) setSelectedId(null);
      setDeleteTarget(null);
      notify(`"${target.title}" berhasil dihapus dari katalog.`, 'success');
    } catch (err) {
      if (err?.status === 401) {
        setDeleteTarget(null);
        notify(err.message || 'Sesi Anda telah berakhir. Silakan masuk kembali.', 'error');
        openAuthModal({
          mode: 'login',
          reason: 'Sesi Anda telah berakhir. Silakan masuk kembali untuk melanjutkan.',
        });
        return;
      }
      notify(err.message || 'Gagal menghapus game. Silakan coba lagi.', 'error');
    }
  }, [deleteTarget, deleteGame, pruneFavorites, selectedId, notify, openAuthModal]);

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
        onOpenManage={handleOpenCreate}
        onOpenLogin={() => openAuthModal({ mode: 'login' })}
        onLogout={handleLogout}
        user={user}
        isAuthenticated={isAuthenticated}
      />

      <main id="main" tabIndex={-1}>
        <HeroSection
          games={games}
          loading={loading}
          backendConnected={backendConnected}
          isAuthenticated={isAuthenticated}
          isFavorite={isFavorite}
          onToggleFavorite={handleToggleFavorite}
          onOpenGame={setSelectedId}
          onOpenManage={handleOpenCreate}
          onOpenAuth={() => openAuthModal({ mode: 'login' })}
          onExploreCatalog={scrollToCatalog}
        />

        <EnergyRibbon />

        <StatsStrip
          stats={stats}
          quickFilter={quickFilter}
          favoriteCount={favoriteCount}
          onSelectQuickFilter={handleSelectQuickFilter}
        />

        <StoreHighlights
          games={games}
          onOpenGame={setSelectedId}
          isFavorite={isFavorite}
          onToggleFavorite={handleToggleFavorite}
          onViewNewReleases={() => handleSelectQuickFilter('new', 'newest')}
          onViewTopRated={() => handleSelectQuickFilter('top-rated', 'rating')}
        />

        <GameCategories
          games={games}
          onSelectGenre={handleSelectGenre}
          activeGenre={genre}
        />

        <div className="section-divider-glow" aria-hidden="true" />

        <GameCatalog
          allGames={games}
          games={filteredGames}
          loading={loading}
          error={error}
          backendConnected={backendConnected}
          isAuthenticated={isAuthenticated}
          user={user}
          onOpenAuth={() => openAuthModal({ mode: 'login' })}
          onReload={reload}
          query={query}
          onQueryChange={setQuery}
          genre={genre}
          onGenreChange={setGenre}
          quickFilter={quickFilter}
          onQuickFilterChange={(tab) => setQuickFilter(tab)}
          sort={sort}
          onSortChange={setSort}
          favoriteCount={favoriteCount}
          isFavorite={isFavorite}
          onToggleFavorite={handleToggleFavorite}
          onOpenGame={setSelectedId}
          onOpenCreate={handleOpenCreate}
          onEditGame={handleOpenEdit}
          onDeleteGame={handleOpenDelete}
          onReset={handleResetFilters}
          totalCount={games.length}
        />

        <ScreenshotGallery games={games} onOpenLightbox={handleOpenLightbox} />

        <DownloadCenter />
      </main>

      <Footer
        onSelectGenre={handleSelectGenre}
        onOpenManage={handleOpenCreate}
        onOpenLogin={() => openAuthModal({ mode: 'login' })}
      />

      <BackToTop />

      {selectedGame ? (
        <GameDetailsModal
          key={selectedGame.id}
          game={selectedGame}
          onClose={() => setSelectedId(null)}
          isFavorite={isFavorite(selectedGame.id)}
          onToggleFavorite={handleToggleFavorite}
          onOpenLightbox={handleOpenLightbox}
          onEdit={handleOpenEdit}
          onDelete={handleOpenDelete}
        />
      ) : null}

      {manageModal ? (
        <GameManagerModal
          key={manageModal.game?.id || 'new-game'}
          mode={manageModal.mode}
          initialGame={manageModal.game}
          submitting={mutating}
          onSubmit={handleSaveGame}
          onAuthExpired={(message) => {
            setManageModal(null);
            notify(message || 'Sesi Anda telah berakhir. Silakan masuk kembali.', 'error');
            openAuthModal({
              mode: 'login',
              reason:
                'Sesi Anda telah berakhir. Silakan masuk kembali untuk menggunakan Asisten AI.',
            });
          }}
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

      {authModal ? (
        <LoginModal
          key={`${isAuthenticated ? 'auth' : 'guest'}-${authModal.mode}`}
          onClose={() => setAuthModal(null)}
          user={user}
          isAuthenticated={isAuthenticated}
          initialMode={authModal.mode}
          reason={authModal.reason}
          onLogin={login}
          onRegister={register}
          onLogout={handleLogout}
          onRefreshProfile={refreshProfile}
          onSuccess={handleAuthSuccess}
        />
      ) : null}

      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
