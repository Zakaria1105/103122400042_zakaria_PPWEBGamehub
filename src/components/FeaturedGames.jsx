import { useCallback, useEffect, useMemo, useState } from 'react';
import { FEATURED_IDS } from '../data/games';
import GameImage from './GameImage';
import { GenreBadge, RatingBadge, TagBadge } from './GameBadges';
import { ArrowLeftIcon, ArrowRightIcon, InfoIcon } from './Icon';

const AUTOPLAY_MS = 7000;

export default function FeaturedGames({ games = [], onOpenGame }) {
  const featured = useMemo(() => {
    const marked = games.filter((g) => g.isFeatured);
    if (marked.length > 0) return marked;
    const byId = FEATURED_IDS.map((id) => games.find((g) => g.id === id)).filter(Boolean);
    return byId.length > 0 ? byId : games.slice(0, 4);
  }, [games]);

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = featured.length;
  const safeIndex = total > 0 ? index % total : 0;
  const game = featured[safeIndex];

  const goTo = useCallback(
    (next) => {
      if (total === 0) return;
      setIndex(((next % total) + total) % total);
    },
    [total],
  );

  useEffect(() => {
    if (paused || total < 2) return undefined;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % total);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, total]);

  const handleKeyDown = (event) => {
    if (event.target.closest('input, textarea, select')) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(safeIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(safeIndex + 1);
    }
  };

  if (!game) return null;

  return (
    <section
      className="relative overflow-x-clip pb-16 pt-8 sm:pb-20"
      id="featured"
      aria-labelledby="featured-title"
      data-reveal
    >
      <div
        className="ambient-orb right-[-6%] top-[12%] h-[320px] w-[320px]"
        style={{ background: 'rgba(225, 29, 72, 0.18)' }}
        aria-hidden="true"
      />
      <div className="hub-container relative z-[1]">
        <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Pilihan Editor</p>
            <h2 className="section-title" id="featured-title">
              GAME UNGGULAN
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="icon-btn"
              onClick={() => goTo(safeIndex - 1)}
              aria-label="Game unggulan sebelumnya"
            >
              <ArrowLeftIcon size={17} />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => goTo(safeIndex + 1)}
              aria-label="Game unggulan berikutnya"
            >
              <ArrowRightIcon size={17} />
            </button>
          </div>
        </header>

        <div
          className="liquid-glass relative overflow-hidden rounded-3xl transition duration-300 hover:border-hub-accent/55"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Slider game unggulan"
        >
          <div className="grid lg:grid-cols-[1.28fr_0.72fr]">
            <div className="relative aspect-[16/9] overflow-hidden bg-hub-surface lg:aspect-auto lg:min-h-[380px]">
              <GameImage
                key={game.id}
                src={game.banner}
                alt={`Banner unggulan ${game.title} (artwork lokal GAMEHUB)`}
                variant="wide"
                width="960"
                height="540"
                className="h-full w-full object-cover transition duration-700"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070609]/45 via-transparent to-[#0f0b10]/95 hidden lg:block"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f0b10] via-transparent to-transparent lg:hidden"
                aria-hidden="true"
              />
            </div>

            <div className="relative flex flex-col justify-between gap-6 p-6 sm:p-8">
              <div>
                <div className="badge-row">
                  <TagBadge tag={game.tag} />
                  <GenreBadge>{game.genreLabel}</GenreBadge>
                  <RatingBadge rating={game.rating} source={game.ratingSource} />
                </div>

                <h3 className="mt-4 font-heading text-2xl text-hub-text sm:text-3xl">
                  {game.title}
                </h3>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-hub-crimson">
                  {game.developer} · {game.releaseDate}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-hub-muted">
                  {game.shortDescription || game.description}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    className="btn min-h-[44px]"
                    onClick={() => onOpenGame(game.id)}
                  >
                    <InfoIcon size={16} />
                    LIHAT DETAIL
                  </button>
                  <span className="text-xs font-semibold text-hub-muted">{game.sizeLabel}</span>
                </div>

                <div className="flex items-center justify-between border-t border-hub-line pt-4">
                  <div className="flex items-center gap-2" role="tablist" aria-label="Pilih slide unggulan">
                    {featured.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === safeIndex}
                        aria-label={`Tampilkan ${item.title}`}
                        onClick={() => goTo(idx)}
                        className={`h-2.5 rounded-full transition-all ${
                          idx === safeIndex
                            ? 'w-8 bg-hub-accent shadow-[0_0_12px_rgba(225,29,72,0.85)]'
                            : 'w-2.5 bg-white/20 hover:bg-hub-crimson/65'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-hub-muted">
                    {safeIndex + 1} / {total}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
