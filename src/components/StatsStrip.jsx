import { GENRES } from '../data/games';
import { QUICK_FILTERS } from '../utils/catalogHelpers';
import { BoltIcon, GamepadIcon, HeartIcon, LayersIcon, SparkleIcon, StarIcon } from './Icon';

/**
 * Strip statistik real-time dari GET /games/stats + pintasan Quick Browse ala Steam.
 */
export default function StatsStrip({
  stats,
  quickFilter = 'all',
  favoriteCount = 0,
  onSelectQuickFilter,
}) {
  const totalGames = Number(stats?.totalGames ?? 0);
  const avgRating = Number(stats?.averageRating ?? 0).toFixed(2);
  const newReleasesCount = Number(stats?.newReleasesCount ?? 0);
  const totalSizeGB = Math.round(Number(stats?.totalSizeGB ?? 0));
  const activeGenresCount = Object.values(stats?.byGenre ?? {}).filter((n) => n > 0).length;

  return (
    <section className="py-3 sm:py-4" aria-label="Ringkasan statistik katalog dan jelajah cepat">
      <div className="hub-container">
        <div className="liquid-glass rounded-2xl p-3.5 sm:p-4">
          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
              <span className="inline-grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-hub-accent/35 bg-hub-accent/15 text-hub-crimson">
                <GamepadIcon size={18} />
              </span>
              <div className="min-w-0">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.12em] text-hub-muted">
                  Total Game
                </p>
                <p className="font-heading text-lg leading-tight text-hub-text">
                  {totalGames}{' '}
                  <span className="font-sans text-[0.68rem] font-normal text-hub-muted">
                    ({totalSizeGB} GB)
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
              <span className="inline-grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-amber-400/35 bg-amber-400/15 text-amber-300">
                <StarIcon size={17} filled />
              </span>
              <div className="min-w-0">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.12em] text-hub-muted">
                  Rata-rata Rating
                </p>
                <p className="font-heading text-lg leading-tight text-amber-300">
                  {avgRating}{' '}
                  <span className="font-sans text-[0.68rem] font-normal text-hub-muted">/ 5.0</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
              <span className="inline-grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-hub-soft/30 bg-hub-soft/10 text-hub-soft">
                <LayersIcon size={17} />
              </span>
              <div className="min-w-0">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.12em] text-hub-muted">
                  Total Genre
                </p>
                <p className="font-heading text-lg leading-tight text-hub-text">
                  {GENRES.length}{' '}
                  <span className="font-sans text-[0.68rem] font-normal text-hub-muted">
                    ({activeGenresCount} terisi)
                  </span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectQuickFilter?.('new')}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-left transition hover:border-hub-accent/55 hover:bg-hub-accent/10"
            >
              <span className="inline-grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-hub-accent/40 bg-hub-accent/15 text-hub-crimson">
                <SparkleIcon size={17} />
              </span>
              <div className="min-w-0">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.12em] text-hub-muted">
                  Rilis Terbaru
                </p>
                <p className="font-heading text-lg leading-tight text-hub-text">
                  {newReleasesCount}{' '}
                  <span className="font-sans text-[0.68rem] font-normal text-hub-crimson">
                    judul →
                  </span>
                </p>
              </div>
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-hub-line pt-3">
            <span className="inline-flex items-center gap-1.5 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-hub-muted">
              <BoltIcon size={13} className="text-hub-crimson" />
              Jelajah Cepat:
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {QUICK_FILTERS.map((tab) => {
                const active = quickFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onSelectQuickFilter?.(tab.id)}
                    aria-pressed={active}
                    className={`chip !px-3 !py-1.5 text-[0.68rem] min-h-[34px] ${
                      active ? 'chip-active' : ''
                    }`}
                  >
                    {tab.id === 'favorites' ? <HeartIcon size={12} filled={active} /> : null}
                    {tab.label}
                    {tab.id === 'favorites' ? (
                      <span className="chip-count">{favoriteCount}</span>
                    ) : null}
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
