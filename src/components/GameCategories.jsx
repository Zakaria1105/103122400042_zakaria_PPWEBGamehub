import { useMemo } from 'react';
import { GENRES } from '../data/games';
import { ArrowRightIcon, GenreIcon } from './Icon';

export default function GameCategories({ games = [], onSelectGenre, activeGenre }) {
  const counts = useMemo(() => {
    const map = {};
    for (const g of GENRES) map[g.id] = 0;
    for (const game of games) {
      for (const genreName of game.genres ?? []) {
        if (genreName in map) map[genreName] += 1;
      }
    }
    return map;
  }, [games]);

  return (
    <section className="relative overflow-x-clip py-16 sm:py-20" id="categories" aria-labelledby="categories-title" data-reveal>
      <div
        className="ambient-orb left-[18%] top-[10%] h-[300px] w-[300px]"
        style={{ background: 'rgba(225, 29, 72, 0.14)' }}
        aria-hidden="true"
      />
      <div className="hub-container relative z-[1]">
        <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Temukan gaya bermainmu</p>
            <h2 className="section-title" id="categories-title">
              KATEGORI GAME
            </h2>
          </div>
          <span className="editorial-note">
            Jumlah judul dihitung langsung dari data katalog aktif GAMEHUB.
          </span>
        </header>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {GENRES.map((genre) => {
            const count = counts[genre.id] ?? 0;
            const isActive = activeGenre === genre.id;
            return (
              <button
                key={genre.id}
                type="button"
                className={`category-card group text-left min-h-[116px] ${
                  isActive
                    ? 'border-hub-accent/70 shadow-[inset_0_1px_0_rgba(255,205,214,0.24),0_0_28px_rgba(225,29,72,0.3)]'
                    : ''
                }`}
                onClick={() => onSelectGenre(genre.id)}
                aria-pressed={isActive}
                aria-label={`Saring katalog berdasarkan genre ${genre.label}, ${count} judul`}
              >
                <span
                  className="inline-grid h-10 w-10 place-items-center rounded-xl border border-hub-accent/35 bg-hub-accent/15 text-hub-soft transition group-hover:bg-hub-accent group-hover:text-white"
                  aria-hidden="true"
                >
                  <GenreIcon genre={genre.id} size={19} />
                </span>
                <h3 className="mt-3 flex items-center justify-between gap-2 text-xs font-bold tracking-wider text-hub-text">
                  {genre.label.toUpperCase()}
                  <ArrowRightIcon
                    size={14}
                    className="text-hub-crimson transition-transform group-hover:translate-x-1"
                  />
                </h3>
                <p className="mt-1 text-xs text-hub-muted">
                  {count > 0 ? `${count} judul` : 'Belum ada judul'}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
