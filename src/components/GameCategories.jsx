import { useMemo } from 'react';
import { GENRES } from '../data/games';
import { countGamesByGenre, matchesGenre } from '../utils/catalogHelpers';
import GameImage from './GameImage';
import { ArrowRightIcon, GenreIcon } from './Icon';

export default function GameCategories({ games = [], onSelectGenre, activeGenre }) {
  const counts = useMemo(() => countGamesByGenre(games), [games]);

  const genreArtwork = useMemo(() => {
    const map = {};
    for (const item of GENRES) {
      const sample = games.find((game) => matchesGenre(game, item.id) && (game.banner || game.cover));
      if (sample) map[item.id] = sample.banner || sample.cover;
    }
    return map;
  }, [games]);

  return (
    <section
      className="relative overflow-x-clip scroll-mt-20 py-6 sm:py-8"
      id="categories"
      aria-labelledby="categories-title"
    >
      <div className="hub-container relative z-[1]">
        <header className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">Jelajahi Berdasarkan Genre</p>
            <h2 className="mt-1 font-heading text-xl uppercase text-hub-text sm:text-2xl" id="categories-title">
              KATEGORI GAME PC
            </h2>
          </div>
          <span className="editorial-note">
            Klik genre mana saja untuk langsung menyaring Katalog Utama di bawah.
          </span>
        </header>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5">
          {GENRES.map((genre) => {
            const count = counts[genre.id] ?? 0;
            const isActive = activeGenre === genre.id;
            const bgImg = genreArtwork[genre.id];

            return (
              <button
                key={genre.id}
                type="button"
                className={`category-card group relative min-h-[96px] justify-end !p-3.5 text-left ${
                  isActive
                    ? 'border-hub-accent/80 shadow-[inset_0_1px_0_rgba(255,205,214,0.28),0_0_24px_rgba(225,29,72,0.34)]'
                    : ''
                }`}
                onClick={() => onSelectGenre(genre.id)}
                aria-pressed={isActive}
                aria-label={`Saring katalog berdasarkan genre ${genre.label}, ${count} judul`}
              >
                {bgImg ? (
                  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                    <GameImage
                      src={bgImg}
                      alt=""
                      variant="wide"
                      className="h-full w-full object-cover opacity-22 transition duration-500 group-hover:scale-110 group-hover:opacity-35"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09060b] via-[#0d080f]/82 to-[#0d080f]/45" />
                  </div>
                ) : null}

                <div className="relative z-[1] flex items-center justify-between gap-2">
                  <span
                    className={`inline-grid h-8 w-8 place-items-center rounded-lg border transition ${
                      isActive
                        ? 'border-hub-soft/50 bg-hub-accent text-white'
                        : 'border-hub-accent/35 bg-hub-accent/15 text-hub-soft group-hover:bg-hub-accent group-hover:text-white'
                    }`}
                    aria-hidden="true"
                  >
                    <GenreIcon genre={genre.id} size={16} />
                  </span>
                  <ArrowRightIcon
                    size={14}
                    className="text-hub-crimson transition-transform group-hover:translate-x-1"
                  />
                </div>

                <div className="relative z-[1] mt-2">
                  <h3 className="text-xs font-bold tracking-wider text-hub-text">
                    {genre.label.toUpperCase()}
                  </h3>
                  <p className="mt-0.5 text-[0.7rem] text-hub-muted">
                    {count > 0 ? `${count} judul` : 'Belum ada judul'}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
