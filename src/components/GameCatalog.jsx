import GameCard from './GameCard';
import GameFilters from './GameFilters';
import { AlertIcon, GamepadIcon, HeartIcon, PlusIcon, RefreshIcon, ServerIcon } from './Icon';
import { GENRES } from '../data/games';

export default function GameCatalog({
  allGames = [],
  games,
  loading,
  error,
  backendConnected,
  onReload,
  query,
  onQueryChange,
  genre,
  onGenreChange,
  sort,
  onSortChange,
  favoritesOnly,
  onToggleFavorites,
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

  return (
    <section
      className="relative overflow-x-clip scroll-mt-24 border-y border-hub-line bg-hub-surface/60 py-16 sm:py-20"
      id="popular"
      aria-labelledby="popular-title"
      data-reveal
    >
      <div
        className="ambient-orb left-[-8%] top-[8%] h-[360px] w-[360px]"
        style={{ background: 'rgba(225, 29, 72, 0.16)' }}
        aria-hidden="true"
      />
      <div
        className="ambient-orb bottom-[6%] right-[-6%] h-[340px] w-[340px]"
        style={{ background: 'rgba(190, 18, 60, 0.14)' }}
        aria-hidden="true"
      />
      <div className="hub-container relative z-[1]">
        <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Katalog Fullstack · NestJS REST API</p>
            <h2 className="section-title" id="popular-title">
              KATALOG GAME PC
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className="status-pill"
              data-status={backendConnected ? 'online' : 'offline'}
              title={
                backendConnected
                  ? 'Terhubung ke backend NestJS REST API'
                  : 'Backend NestJS belum dapat dihubungi'
              }
            >
              <span
                className={`status-dot ${backendConnected ? 'bg-hub-success' : 'bg-hub-error'}`}
                aria-hidden="true"
              />
              <ServerIcon size={13} />
              {backendConnected ? 'API NESTJS AKTIF' : 'BACKEND OFFLINE'}
            </span>

            <button
              type="button"
              className="btn btn-sm min-h-[44px]"
              onClick={onOpenCreate}
            >
              <PlusIcon size={15} />
              TAMBAH GAME
            </button>
          </div>
        </header>

        <span className="block scroll-mt-28" id="games" aria-hidden="true" />

        {error ? (
          <div
            role="alert"
            className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-hub-error/45 bg-hub-error/10 p-4 text-sm text-red-100"
          >
            <div className="flex items-start gap-3">
              <AlertIcon size={20} className="mt-0.5 shrink-0 text-hub-error" />
              <div>
                <p className="font-bold text-white">Gagal terhubung ke backend NestJS</p>
                <p className="mt-0.5 text-xs text-red-200/90">
                  {error} Pastikan server backend berjalan di{' '}
                  <code className="rounded bg-black/30 px-1.5 py-0.5">http://localhost:3001</code>{' '}
                  (<code className="rounded bg-black/30 px-1.5 py-0.5">cd backend &amp;&amp; npm run start:dev</code>).
                </p>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-outline btn-sm min-h-[44px]"
              onClick={onReload}
            >
              <RefreshIcon size={14} />
              MUAT ULANG API
            </button>
          </div>
        ) : null}

        <GameFilters
          allGames={allGames}
          query={query}
          onQueryChange={onQueryChange}
          genre={genre}
          onGenreChange={onGenreChange}
          sort={sort}
          onSortChange={onSortChange}
          favoritesOnly={favoritesOnly}
          onToggleFavorites={onToggleFavorites}
          favoriteCount={favoriteCount}
          resultCount={games.length}
          totalCount={totalCount}
          onReset={onReset}
        />

        <div className="mt-8" id="game-results">
          {loading ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-busy="true">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={idx}
                  className="liquid-glass animate-pulse overflow-hidden rounded-2xl p-3"
                >
                  <div className="aspect-[2/3] w-full rounded-xl bg-hub-elevated" />
                  <div className="mt-4 h-4 w-3/4 rounded bg-hub-elevated" />
                  <div className="mt-2 h-3 w-1/2 rounded bg-hub-elevated" />
                  <div className="mt-4 h-10 w-full rounded-xl bg-hub-elevated" />
                </div>
              ))}
            </div>
          ) : games.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {games.map((game, index) => (
                <GameCard
                  key={game.id}
                  game={game}
                  index={index}
                  isFavorite={isFavorite(game.id)}
                  onToggleFavorite={onToggleFavorite}
                  onOpen={onOpenGame}
                  onEdit={onEditGame}
                  onDelete={onDeleteGame}
                />
              ))}
            </div>
          ) : (
            <div className="liquid-glass rounded-3xl px-6 py-14 text-center">
              <span className="mx-auto inline-grid h-14 w-14 place-items-center rounded-2xl border border-hub-accent/40 bg-hub-accent/15 text-hub-soft">
                {favoritesOnly ? <HeartIcon size={24} /> : <GamepadIcon size={24} />}
              </span>
              <h3 className="mt-4 font-heading text-lg text-hub-text">
                {error
                  ? 'Data katalog belum tersedia'
                  : favoritesOnly && favoriteCount === 0
                    ? 'Belum ada game favorit'
                    : 'Tidak ada game yang cocok'}
              </h3>
              <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-hub-muted">
                {error
                  ? 'Nyalakan backend NestJS terlebih dahulu lalu klik Muat Ulang API untuk mengambil katalog game.'
                  : favoritesOnly && favoriteCount === 0
                    ? 'Klik ikon hati pada kartu game mana saja untuk menyimpannya di browser ini.'
                    : `Coba ubah kata kunci atau reset filter aktif (genre: ${genreLabel}).`}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {error ? (
                  <button type="button" className="btn btn-sm min-h-[44px]" onClick={onReload}>
                    <RefreshIcon size={15} />
                    COBA HUBUNGKAN ULANG
                  </button>
                ) : (
                  <button type="button" className="btn btn-sm min-h-[44px]" onClick={onReset}>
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
