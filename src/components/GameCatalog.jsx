import GameCard from './GameCard';
import GameFilters from './GameFilters';
import {
  AlertIcon,
  GamepadIcon,
  HeartIcon,
  LockIcon,
  PlusIcon,
  RefreshIcon,
  ServerIcon,
  ShieldIcon,
} from './Icon';
import { GENRES } from '../data/games';

export default function GameCatalog({
  allGames = [],
  games,
  loading,
  error,
  backendConnected,
  isAuthenticated = false,
  user = null,
  onOpenAuth,
  onReload,
  query,
  onQueryChange,
  genre,
  onGenreChange,
  quickFilter = 'all',
  onQuickFilterChange,
  sort,
  onSortChange,
  favoriteCount,
  isFavorite,
  onToggleFavorite,
  onOpenGame,
  onOpenCreate,
  onEditGame,
  onDeleteGame,
  onReset,
  totalCount,
}) {
  const genreLabel = GENRES.find((item) => item.id === genre)?.label ?? genre;
  const favoritesOnly = quickFilter === 'favorites';

  return (
    <section
      className="relative overflow-x-clip scroll-mt-20 border-y border-hub-line bg-hub-surface/65 py-8 sm:py-10"
      id="games"
      aria-labelledby="catalog-title"
    >
      <div
        className="ambient-orb left-[-8%] top-[8%] h-[320px] w-[320px]"
        style={{ background: 'rgba(225, 29, 72, 0.14)' }}
        aria-hidden="true"
      />
      <div
        className="ambient-orb bottom-[6%] right-[-6%] h-[300px] w-[300px]"
        style={{ background: 'rgba(190, 18, 60, 0.12)' }}
        aria-hidden="true"
      />

      <div className="hub-container relative z-[1]">
        <header className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">Eksplorasi Koleksi</p>
            <h2 className="mt-1 font-heading text-2xl uppercase text-hub-text sm:text-3xl" id="catalog-title">
              KATALOG GAME PC
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className="status-pill !py-1.5 text-[0.68rem]"
              data-status={backendConnected ? 'online' : 'offline'}
              title={
                backendConnected
                  ? 'Katalog tersinkronisasi dengan server'
                  : 'Tidak dapat terhubung ke server katalog'
              }
            >
              <span
                className={`status-dot ${backendConnected ? 'bg-hub-success' : 'bg-hub-error'}`}
                aria-hidden="true"
              />
              <ServerIcon size={12} />
              {backendConnected ? 'ONLINE' : 'TERPUTUS'}
            </span>

            <button
              type="button"
              className="status-pill !py-1.5 text-[0.68rem] cursor-pointer transition hover:border-hub-accent/60"
              data-status={isAuthenticated ? 'online' : 'offline'}
              onClick={onOpenAuth}
              title={
                isAuthenticated && user
                  ? `Masuk sebagai ${user.email}`
                  : 'Masuk untuk menambah, menyunting, atau menghapus game'
              }
            >
              {isAuthenticated ? <ShieldIcon size={12} /> : <LockIcon size={12} />}
              {isAuthenticated ? 'AKUN AKTIF' : 'KELOLA KATALOG'}
            </button>

            <button
              type="button"
              className="btn btn-sm min-h-[38px]"
              onClick={onOpenCreate}
            >
              <PlusIcon size={14} />
              TAMBAH GAME
            </button>
          </div>
        </header>

        {error ? (
          <div
            role="alert"
            className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-hub-error/45 bg-hub-error/10 p-3.5 text-sm text-red-100"
          >
            <div className="flex items-start gap-2.5">
              <AlertIcon size={18} className="mt-0.5 shrink-0 text-hub-error" />
              <div>
                <p className="font-bold text-white">Gagal memuat katalog game</p>
                <p className="mt-0.5 text-xs text-red-200/90">
                  {error} Silakan periksa koneksi Anda lalu klik Muat Ulang untuk mencoba lagi.
                </p>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-outline btn-sm min-h-[38px]"
              onClick={onReload}
            >
              <RefreshIcon size={13} />
              MUAT ULANG
            </button>
          </div>
        ) : null}

        <GameFilters
          allGames={allGames}
          query={query}
          onQueryChange={onQueryChange}
          genre={genre}
          onGenreChange={onGenreChange}
          quickFilter={quickFilter}
          onQuickFilterChange={onQuickFilterChange}
          sort={sort}
          onSortChange={onSortChange}
          favoriteCount={favoriteCount}
          resultCount={games.length}
          totalCount={totalCount}
          onReset={onReset}
        />

        <div className="mt-5" id="game-results">
          {loading ? (
            <div
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              aria-busy="true"
            >
              {Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={idx}
                  className="liquid-glass animate-pulse overflow-hidden rounded-2xl p-3"
                >
                  <div className="aspect-[16/9] w-full rounded-xl bg-hub-elevated" />
                  <div className="mt-3 h-4 w-3/4 rounded bg-hub-elevated" />
                  <div className="mt-2 h-3 w-1/2 rounded bg-hub-elevated" />
                  <div className="mt-3 h-9 w-full rounded-xl bg-hub-elevated" />
                </div>
              ))}
            </div>
          ) : games.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {games.map((game, index) => (
                <GameCard
                  key={game.id}
                  game={game}
                  index={index}
                  isFavorite={isFavorite(game.id)}
                  isAuthenticated={isAuthenticated}
                  onToggleFavorite={onToggleFavorite}
                  onOpen={onOpenGame}
                  onEdit={onEditGame}
                  onDelete={onDeleteGame}
                />
              ))}
            </div>
          ) : (
            <div className="liquid-glass flex flex-col items-center justify-between gap-4 rounded-2xl px-5 py-6 text-center sm:flex-row sm:text-left">
              <div className="flex flex-col items-center gap-3 sm:flex-row">
                <span className="inline-grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-hub-accent/40 bg-hub-accent/15 text-hub-soft">
                  {favoritesOnly ? <HeartIcon size={20} /> : <GamepadIcon size={20} />}
                </span>
                <div>
                  <h3 className="font-heading text-base text-hub-text">
                    {error
                      ? 'Data katalog belum tersedia'
                      : favoritesOnly && favoriteCount === 0
                        ? 'Belum ada game favorit'
                        : 'Tidak ada game yang cocok dengan filter aktif'}
                  </h3>
                  <p className="mt-0.5 text-xs text-hub-muted">
                    {error
                      ? 'Server katalog sedang tidak dapat dihubungi. Klik Muat Ulang untuk mencoba lagi.'
                      : favoritesOnly && favoriteCount === 0
                        ? 'Klik ikon hati pada kartu game mana saja untuk menyimpannya ke daftar favorit.'
                        : `Filter aktif: genre ${genreLabel}${query.trim() ? `, kata kunci “${query.trim()}”` : ''}. Reset filter untuk melihat seluruh katalog.`}
                  </p>
                </div>
              </div>

              <div className="shrink-0">
                {error ? (
                  <button type="button" className="btn btn-sm min-h-[40px]" onClick={onReload}>
                    <RefreshIcon size={14} />
                    HUBUNGKAN ULANG
                  </button>
                ) : (
                  <button type="button" className="btn btn-sm min-h-[40px]" onClick={onReset}>
                    <RefreshIcon size={14} />
                    RESET FILTER
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
