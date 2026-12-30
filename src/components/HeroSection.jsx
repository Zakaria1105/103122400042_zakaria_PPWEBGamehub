import { useCallback, useEffect, useMemo, useState } from 'react';
import { FEATURED_IDS } from '../data/games';
import { getGameGenres } from '../utils/catalogHelpers';
import GameImage from './GameImage';
import { GenreBadge, RatingBadge, TagBadge } from './GameBadges';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  GamepadIcon,
  HeartIcon,
  InfoIcon,
  LockIcon,
  PlusIcon,
  ServerIcon,
  ShieldIcon,
  SparkleIcon,
} from './Icon';

const AUTOPLAY_MS = 7500;

export default function HeroSection({
  games = [],
  loading = false,
  backendConnected = false,
  isAuthenticated = false,
  isFavorite,
  onToggleFavorite,
  onOpenGame,
  onOpenManage,
  onOpenAuth,
  onExploreCatalog,
}) {
  const featured = useMemo(() => {
    if (games.length === 0) return [];
    const seen = new Set();
    const list = [];

    const pushUnique = (item) => {
      if (!item || seen.has(item.id)) return;
      seen.add(item.id);
      list.push(item);
    };

    games.filter((g) => g.isFeatured).forEach(pushUnique);
    FEATURED_IDS.forEach((id) => pushUnique(games.find((g) => g.id === id)));
    [...games]
      .sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0))
      .forEach(pushUnique);

    return list.slice(0, 6);
  }, [games]);

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [previewSrc, setPreviewSrc] = useState(null);

  const total = featured.length;
  const safeIndex = total > 0 ? index % total : 0;
  const activeGame = featured[safeIndex] ?? null;

  const goTo = useCallback(
    (next) => {
      if (total === 0) return;
      setIndex(((next % total) + total) % total);
      setPreviewSrc(null);
    },
    [total],
  );

  useEffect(() => {
    if (paused || total < 2) return undefined;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % total);
      setPreviewSrc(null);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, total]);

  const thumbnails = useMemo(() => {
    if (!activeGame) return [];
    const shots = Array.isArray(activeGame.screenshots)
      ? activeGame.screenshots.slice(0, 4).map((shot, idx) => ({
          src: shot.src,
          alt: shot.alt || `${activeGame.title} pratinjau ${idx + 1}`,
        }))
      : [];

    if (shots.length >= 2) return shots;

    const extras = [activeGame.banner, activeGame.capsule, activeGame.cover]
      .filter(Boolean)
      .map((src, idx) => ({ src, alt: `${activeGame.title} media ${idx + 1}` }));

    const merged = [...shots];
    for (const item of extras) {
      if (!merged.some((m) => m.src === item.src)) merged.push(item);
      if (merged.length >= 4) break;
    }
    return merged;
  }, [activeGame]);

  const mainVisual = previewSrc || activeGame?.banner || activeGame?.cover || '';
  const activeGenres = activeGame ? getGameGenres(activeGame).slice(0, 4) : [];
  const fav = activeGame ? Boolean(isFavorite?.(activeGame.id)) : false;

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

  return (
    <section
      className="relative overflow-hidden pt-5 pb-6 sm:pt-6 sm:pb-8"
      id="home"
      aria-labelledby="hero-title"
    >
      <div
        className="hero-blob left-[-10%] top-[-18%] h-[360px] w-[360px]"
        style={{ background: 'rgba(225, 29, 72, 0.28)' }}
        data-parallax="0.14"
        aria-hidden="true"
      />
      <div
        className="hero-blob right-[-8%] top-[12%] h-[300px] w-[300px]"
        style={{ background: 'rgba(190, 18, 60, 0.2)', animationDelay: '1.4s' }}
        data-parallax="-0.08"
        aria-hidden="true"
      />

      <div className="hub-container relative z-[1]">
        {/* Storefront Top Action Bar */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="eyebrow">
              <SparkleIcon size={12} />
              UNGGULAN &amp; REKOMENDASI · GAMEHUB STORE
            </p>
            <h1
              className="mt-1 font-heading text-xl tracking-wide text-hub-text sm:text-2xl lg:text-[1.75rem]"
              id="hero-title"
            >
              JELAJAHI KATALOG <span className="text-gradient">GAME PC</span> TERKURASI
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className="status-pill !py-1.5 text-[0.68rem]"
              data-status={backendConnected ? 'online' : 'offline'}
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
              className="status-pill !py-1.5 text-[0.68rem] transition hover:border-hub-accent/60"
              data-status={isAuthenticated ? 'online' : 'offline'}
              onClick={onOpenAuth}
            >
              {isAuthenticated ? <ShieldIcon size={12} /> : <LockIcon size={12} />}
              {isAuthenticated ? 'AKUN AKTIF' : 'MASUK'}
            </button>

            <button
              type="button"
              className="btn btn-outline btn-sm min-h-[38px]"
              onClick={onExploreCatalog}
            >
              <GamepadIcon size={14} />
              KATALOG
            </button>

            <button
              type="button"
              className="btn btn-sm min-h-[38px]"
              onClick={onOpenManage}
            >
              <PlusIcon size={14} />
              TAMBAH GAME
            </button>
          </div>
        </div>

        {/* Steam-Style 2-Column Featured Carousel */}
        {loading && !activeGame ? (
          <div className="liquid-glass grid animate-pulse overflow-hidden rounded-2xl lg:grid-cols-[1.52fr_1fr]">
            <div className="aspect-[16/9] w-full bg-hub-elevated" />
            <div className="space-y-3 p-5">
              <div className="h-6 w-2/3 rounded bg-hub-elevated" />
              <div className="h-4 w-full rounded bg-hub-elevated" />
              <div className="grid grid-cols-2 gap-2 pt-2">
                <div className="aspect-[16/9] rounded-lg bg-hub-elevated" />
                <div className="aspect-[16/9] rounded-lg bg-hub-elevated" />
                <div className="aspect-[16/9] rounded-lg bg-hub-elevated" />
                <div className="aspect-[16/9] rounded-lg bg-hub-elevated" />
              </div>
              <div className="h-10 w-full rounded-xl bg-hub-elevated" />
            </div>
          </div>
        ) : activeGame ? (
          <div
            className="liquid-glass relative overflow-hidden rounded-2xl border border-white/14 transition duration-300 hover:border-hub-accent/55"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => {
              setPaused(false);
              setPreviewSrc(null);
            }}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Carousel game unggulan GAMEHUB"
          >
            <div className="grid lg:grid-cols-[1.52fr_1fr]">
              {/* Left Column: Main Full-Size Visual */}
              <div className="group relative aspect-[16/9] w-full overflow-hidden bg-[#0a070c] lg:aspect-auto lg:min-h-[400px]">
                <button
                  type="button"
                  onClick={() => onOpenGame?.(activeGame.id)}
                  className="block h-full w-full text-left focus-visible:outline-none"
                  aria-label={`Buka detail ${activeGame.title}`}
                >
                  <GameImage
                    key={mainVisual || activeGame.id}
                    src={mainVisual}
                    alt={`Tampilan utama ${activeGame.title} (artwork lokal GAMEHUB)`}
                    variant="wide"
                    loading="eager"
                    fetchPriority="high"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </button>

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070609]/90 via-transparent to-[#070609]/35"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-y-0 right-0 hidden w-24 bg-gradient-to-l from-[#100a0f] to-transparent lg:block"
                  aria-hidden="true"
                />

                {/* Top Left & Top Right Badges */}
                <div className="pointer-events-none absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
                  <TagBadge tag={activeGame.tag || 'UNGGULAN'} />
                  <RatingBadge rating={activeGame.rating} source={activeGame.ratingSource} />
                </div>

                {/* Prev/Next Overlay Buttons */}
                {total > 1 ? (
                  <>
                    <button
                      type="button"
                      className="icon-btn !absolute left-3 top-1/2 z-10 -translate-y-1/2 !bg-[#070609]/75 backdrop-blur-md"
                      onClick={(event) => {
                        event.stopPropagation();
                        goTo(safeIndex - 1);
                      }}
                      aria-label="Slide unggulan sebelumnya"
                    >
                      <ArrowLeftIcon size={17} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn !absolute right-3 top-1/2 z-10 -translate-y-1/2 !bg-[#070609]/75 backdrop-blur-md"
                      onClick={(event) => {
                        event.stopPropagation();
                        goTo(safeIndex + 1);
                      }}
                      aria-label="Slide unggulan berikutnya"
                    >
                      <ArrowRightIcon size={17} />
                    </button>
                  </>
                ) : null}

                {/* Bottom Subtle Caption */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 px-4 py-3">
                  <p className="truncate text-xs font-semibold text-hub-soft">
                    {previewSrc ? 'Pratinjau screenshot · klik untuk detail lengkap' : activeGame.tagline || activeGame.shortDescription}
                  </p>
                  <span className="shrink-0 rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 text-[0.65rem] font-bold text-hub-text backdrop-blur-sm">
                    {activeGame.sizeLabel}
                  </span>
                </div>
              </div>

              {/* Right Column: Dense Steam-Style Info Panel */}
              <div className="flex flex-col justify-between gap-3.5 bg-[#100a0f]/85 p-4 sm:p-5">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => onOpenGame?.(activeGame.id)}
                        className="text-left hover:text-hub-crimson transition"
                      >
                        <h2 className="font-heading text-xl leading-tight text-hub-text sm:text-2xl">
                          {activeGame.title}
                        </h2>
                      </button>
                      <p className="mt-1 text-xs font-semibold text-hub-crimson">
                        {activeGame.developer} · Rilis {activeGame.releaseDate}
                      </p>
                    </div>
                  </div>

                  {/* Interactive 2x2 Mini Thumbnails (Hover to swap main visual) */}
                  {thumbnails.length > 0 ? (
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      {thumbnails.slice(0, 4).map((thumb, thumbIdx) => {
                        const isPreviewing = previewSrc === thumb.src;
                        return (
                          <button
                            key={`${activeGame.id}-thumb-${thumbIdx}`}
                            type="button"
                            onMouseEnter={() => setPreviewSrc(thumb.src)}
                            onFocus={() => setPreviewSrc(thumb.src)}
                            onClick={() => setPreviewSrc(isPreviewing ? null : thumb.src)}
                            className={`relative aspect-[16/9] overflow-hidden rounded-lg border transition ${
                              isPreviewing
                                ? 'border-hub-accent ring-2 ring-hub-accent/45'
                                : 'border-white/10 hover:border-hub-crimson/65'
                            }`}
                            aria-label={`Pratinjau ${activeGame.title} ${thumbIdx + 1}`}
                          >
                            <GameImage
                              src={thumb.src}
                              alt={thumb.alt}
                              variant="wide"
                              className="h-full w-full object-cover"
                            />
                          </button>
                        );
                      })}
                    </div>
                  ) : null}

                  <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-hub-muted">
                    {activeGame.tagline
                      ? `${activeGame.tagline} — ${activeGame.shortDescription}`
                      : activeGame.shortDescription || activeGame.description}
                  </p>

                  {/* Genre Pills + Specs */}
                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    {activeGenres.map((g) => (
                      <GenreBadge key={g}>{g}</GenreBadge>
                    ))}
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[0.65rem] font-semibold text-hub-muted">
                      {activeGame.platform}
                    </span>
                  </div>
                </div>

                {/* Quick Actions + Slide Controls */}
                <div className="space-y-3 border-t border-hub-line pt-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className="btn btn-sm flex-1 min-h-[42px]"
                      onClick={() => onOpenGame?.(activeGame.id)}
                    >
                      <InfoIcon size={15} />
                      LIHAT DETAIL
                    </button>
                    <button
                      type="button"
                      className="icon-btn !h-[42px] !w-[42px] !min-h-[42px] !min-w-[42px]"
                      onClick={() => onToggleFavorite?.(activeGame.id)}
                      aria-pressed={fav}
                      aria-label={
                        fav
                          ? `Hapus ${activeGame.title} dari favorit`
                          : `Tambahkan ${activeGame.title} ke favorit`
                      }
                    >
                      <HeartIcon size={17} filled={fav} />
                    </button>
                  </div>

                  {total > 1 ? (
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-1.5"
                        role="tablist"
                        aria-label="Pilih slide unggulan"
                      >
                        {featured.map((item, idx) => (
                          <button
                            key={item.id}
                            type="button"
                            role="tab"
                            aria-selected={idx === safeIndex}
                            aria-label={`Tampilkan ${item.title}`}
                            onClick={() => goTo(idx)}
                            className={`h-2 rounded-full transition-all ${
                              idx === safeIndex
                                ? 'w-7 bg-hub-accent shadow-[0_0_12px_rgba(225,29,72,0.85)]'
                                : 'w-2 bg-white/25 hover:bg-hub-crimson/70'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="font-mono text-[0.7rem] font-semibold text-hub-muted">
                        {safeIndex + 1} / {total}
                      </span>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
