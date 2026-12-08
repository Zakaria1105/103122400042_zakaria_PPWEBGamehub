import { useMemo } from 'react';
import GameImage from './GameImage';
import { GenreBadge, RatingBadge, TagBadge } from './GameBadges';
import { ArrowRightIcon, HeartIcon } from './Icon';

export default function NewReleases({ games = [], onOpenGame, isFavorite, onToggleFavorite }) {
  const newReleases = useMemo(() => {
    const flagged = games.filter((game) => game.isNew);
    if (flagged.length > 0) return flagged;
    return [...games]
      .sort((a, b) => (b.releaseISO || '').localeCompare(a.releaseISO || ''))
      .slice(0, 4);
  }, [games]);

  if (newReleases.length === 0) return null;

  return (
    <section
      className="relative overflow-x-clip scroll-mt-24 border-y border-hub-line bg-hub-surface/60 py-16 sm:py-20"
      id="new-releases"
      aria-labelledby="new-title"
      data-reveal
    >
      <div
        className="ambient-orb right-[-6%] top-[14%] h-[320px] w-[320px]"
        style={{ background: 'rgba(225, 29, 72, 0.15)' }}
        aria-hidden="true"
      />
      <div className="hub-container relative z-[1]">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Baru dirilis</p>
            <h2 className="section-title" id="new-title">
              RILIS BARU
            </h2>
          </div>
          <span className="editorial-note">Rilis terbaru &amp; rating editorial GAMEHUB.</span>
        </header>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {newReleases.map((game, index) => {
            const fav = isFavorite(game.id);
            return (
              <article
                key={game.id}
                className="release-card group flex flex-col overflow-hidden rounded-2xl"
                style={{ '--delay': `${index * 60}ms` }}
              >
                <div className="cover cover-portrait">
                  <GameImage
                    src={game.cover}
                    alt={`Cover resmi ${game.title} (artwork lokal GAMEHUB)`}
                    variant="cover"
                    width="300"
                    height="450"
                  />
                  <TagBadge tag="BARU" />
                  <RatingBadge rating={game.rating} source={game.ratingSource} />
                </div>

                <div className="release-info flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-hub-crimson">
                      {game.releaseDate}
                    </p>
                    <h3 className="mt-1 truncate font-heading text-base text-hub-text" title={game.title}>
                      {game.title}
                    </h3>
                    <div className="mt-2">
                      <GenreBadge>{game.genreLabel}</GenreBadge>
                    </div>
                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-hub-muted">
                      {game.shortDescription || game.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-2 pt-3 border-t border-hub-line">
                    <button
                      type="button"
                      className="btn btn-sm flex-1 min-h-[44px]"
                      onClick={() => onOpenGame(game.id)}
                    >
                      DETAIL
                      <ArrowRightIcon size={14} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => onToggleFavorite(game.id)}
                      aria-pressed={fav}
                      aria-label={fav ? `Hapus ${game.title} dari favorit` : `Tambahkan ${game.title} ke favorit`}
                    >
                      <HeartIcon size={17} filled={fav} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
