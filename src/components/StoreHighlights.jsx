import { useMemo } from 'react';
import { getGameGenres, sortGames } from '../utils/catalogHelpers';
import GameImage from './GameImage';
import { GenreBadge, RatingBadge, TagBadge } from './GameBadges';
import { ArrowRightIcon, FlameIcon, HeartIcon, SparkleIcon } from './Icon';

/**
 * Seksi sorotan ala Steam Storefront (berbasis data real PostgreSQL):
 * - Kiri: Bento Rilis Terbaru (4 kartu lanskap 16:9)
 * - Kanan: Daftar Terpopuler & Rating Tertinggi (baris horizontal padat)
 */
export default function StoreHighlights({
  games = [],
  onOpenGame,
  isFavorite,
  onToggleFavorite,
  onViewNewReleases,
  onViewTopRated,
}) {
  const newReleases = useMemo(() => {
    const flagged = games.filter((game) => game.isNew);
    const ordered = sortGames(flagged.length >= 4 ? flagged : games, 'newest');
    return ordered.slice(0, 4);
  }, [games]);

  const topPopular = useMemo(() => sortGames(games, 'popularity').slice(0, 5), [games]);

  if (games.length === 0) return null;

  return (
    <section
      className="relative overflow-x-clip scroll-mt-20 py-7 sm:py-9"
      id="highlights"
      aria-labelledby="highlights-title"
    >
      <div className="hub-container relative z-[1]">
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left 7 cols: Rilis Terbaru Bento Grid */}
          <div className="lg:col-span-7">
            <header className="mb-3.5 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="eyebrow">
                  <SparkleIcon size={12} /> BARU DI KATALOG
                </p>
                <h2 className="mt-1 font-heading text-xl uppercase text-hub-text sm:text-2xl" id="highlights-title">
                  RILIS TERBARU
                </h2>
              </div>
              <button
                type="button"
                className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-hub-crimson transition hover:text-white"
                onClick={onViewNewReleases}
              >
                Lihat Semua
                <ArrowRightIcon size={13} />
              </button>
            </header>

            <div className="grid gap-3.5 sm:grid-cols-2">
              {newReleases.map((game) => {
                const fav = Boolean(isFavorite?.(game.id));
                const pills = getGameGenres(game).slice(0, 2);
                return (
                  <article
                    key={game.id}
                    className="release-card group flex flex-col overflow-hidden rounded-2xl"
                  >
                    <div className="cover cover-wide relative">
                      <button
                        type="button"
                        onClick={() => onOpenGame?.(game.id)}
                        className="block h-full w-full text-left"
                        aria-label={`Buka detail ${game.title}`}
                      >
                        <GameImage
                          src={game.banner || game.cover}
                          alt={`Banner ${game.title}`}
                          variant="wide"
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      </button>
                      <TagBadge tag={game.tag || 'BARU'} />
                      <RatingBadge rating={game.rating} source={game.ratingSource} />
                    </div>

                    <div className="flex flex-1 flex-col justify-between gap-2.5 p-3.5">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => onOpenGame?.(game.id)}
                            className="min-w-0 text-left hover:text-hub-crimson transition"
                          >
                            <h3 className="truncate font-heading text-sm text-hub-text" title={game.title}>
                              {game.title}
                            </h3>
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleFavorite?.(game.id)}
                            aria-pressed={fav}
                            aria-label={fav ? `Hapus ${game.title} dari favorit` : `Tambahkan ${game.title} ke favorit`}
                            className="shrink-0 rounded-lg p-1.5 text-hub-muted transition hover:bg-white/10 hover:text-hub-crimson"
                          >
                            <HeartIcon size={15} filled={fav} />
                          </button>
                        </div>

                        <p className="mt-0.5 text-[0.68rem] font-semibold text-hub-crimson">
                          {game.releaseDate} · {game.developer}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hub-line pt-2">
                        <div className="flex flex-wrap gap-1">
                          {pills.map((g) => (
                            <GenreBadge key={g}>{g}</GenreBadge>
                          ))}
                        </div>
                        <span className="text-[0.68rem] font-semibold text-hub-muted">
                          {game.sizeLabel}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Right 5 cols: Terpopuler & Rating Tertinggi List */}
          <div className="flex flex-col lg:col-span-5">
            <header className="mb-3.5 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="eyebrow">
                  <FlameIcon size={12} /> PALING DIMINATI
                </p>
                <h2 className="mt-1 font-heading text-xl uppercase text-hub-text sm:text-2xl">
                  POPULER &amp; TOP RATED
                </h2>
              </div>
              <button
                type="button"
                className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-hub-crimson transition hover:text-white"
                onClick={onViewTopRated}
              >
                Rating Tertinggi
                <ArrowRightIcon size={13} />
              </button>
            </header>

            <div className="liquid-glass flex flex-1 flex-col divide-y divide-hub-line overflow-hidden rounded-2xl">
              {topPopular.map((game, idx) => {
                const pills = getGameGenres(game).slice(0, 2);
                return (
                  <button
                    key={game.id}
                    type="button"
                    onClick={() => onOpenGame?.(game.id)}
                    className="group flex items-center gap-3 p-3 text-left transition hover:bg-hub-accent/[0.10]"
                  >
                    <span className="w-5 shrink-0 text-center font-heading text-xs text-hub-muted group-hover:text-hub-crimson">
                      #{idx + 1}
                    </span>
                    <div className="aspect-[16/9] w-[108px] shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#0a070c]">
                      <GameImage
                        src={game.capsule || game.banner || game.cover}
                        alt={game.title}
                        variant="wide"
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-heading text-sm text-hub-text group-hover:text-hub-soft">
                        {game.title}
                      </p>
                      <p className="mt-0.5 truncate text-[0.68rem] text-hub-muted">
                        {pills.join(' · ')} · {game.developer}
                      </p>
                      <div className="mt-1 flex items-center gap-2 text-[0.68rem] text-hub-muted">
                        <span className="font-bold text-amber-300">
                          ★ {Number(game.rating || 0).toFixed(1)}
                        </span>
                        <span>·</span>
                        <span>{game.sizeLabel}</span>
                      </div>
                    </div>
                    <ArrowRightIcon
                      size={14}
                      className="shrink-0 text-hub-muted transition group-hover:translate-x-0.5 group-hover:text-hub-crimson"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
