import { useMemo } from 'react';
import { GENRES, SORT_OPTIONS } from '../data/games';
import { countGamesByGenre, QUICK_FILTERS } from '../utils/catalogHelpers';
import GameSearch from './GameSearch';
import { FilterIcon, GenreIcon, HeartIcon, RefreshIcon } from './Icon';

export default function GameFilters({
  allGames = [],
  query,
  onQueryChange,
  genre,
  onGenreChange,
  quickFilter = 'all',
  onQuickFilterChange,
  sort,
  onSortChange,
  favoriteCount,
  resultCount,
  totalCount,
  onReset,
}) {
  const hasActiveFilter =
    query.trim() !== '' || genre !== 'Semua' || quickFilter !== 'all' || sort !== 'popularity';

  const genreCounts = useMemo(() => countGamesByGenre(allGames), [allGames]);
  const quickFilterLabel =
    QUICK_FILTERS.find((item) => item.id === quickFilter)?.label ?? quickFilter;

  return (
    <div className="filter-bar p-3.5 sm:p-4">
      {/* Row 1: Search Bar + Sort Dropdown */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
        <div className="flex-1">
          <label
            className="mb-1 flex items-center gap-1.5 text-[0.66rem] font-bold uppercase tracking-[0.12em] text-hub-muted"
            htmlFor="catalog-search"
          >
            <FilterIcon size={12} />
            Cari di katalog
          </label>
          <GameSearch
            id="catalog-search"
            value={query}
            onChange={onQueryChange}
            placeholder="Cari judul, developer, publisher, tagline, atau genre…"
            onSubmit={() => {
              document
                .getElementById('game-results')
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
          />
        </div>

        <div className="flex flex-wrap items-end gap-2">
          <div className="min-w-[170px] flex-1 sm:min-w-[190px] sm:flex-none">
            <label
              className="mb-1 block text-[0.66rem] font-bold uppercase tracking-[0.12em] text-hub-muted"
              htmlFor="sort-select"
            >
              Urutkan
            </label>
            <select
              id="sort-select"
              className="field-input !py-2.5 text-sm bg-hub-surface"
              value={sort}
              onChange={(event) => onSortChange(event.target.value)}
            >
              {SORT_OPTIONS.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                  className="bg-[#0f0b10] text-[#faf5f7]"
                >
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {hasActiveFilter ? (
            <button
              type="button"
              className="btn btn-outline btn-sm min-h-[42px]"
              onClick={onReset}
            >
              <RefreshIcon size={13} />
              RESET FILTER
            </button>
          ) : null}
        </div>
      </div>

      {/* Row 2: Quick-Filter Tabs */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-hub-line pt-3">
        <span className="mr-1 text-[0.64rem] font-bold uppercase tracking-[0.12em] text-hub-muted">
          Tab:
        </span>
        {QUICK_FILTERS.map((tab) => {
          const active = quickFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              className={`chip !px-3 !py-1.5 text-[0.68rem] min-h-[34px] ${
                active ? 'chip-active' : ''
              }`}
              onClick={() => onQuickFilterChange?.(tab.id)}
              aria-pressed={active}
            >
              {tab.id === 'favorites' ? <HeartIcon size={12} filled={active} /> : null}
              {tab.label}
              {tab.id === 'favorites' ? <span className="chip-count">{favoriteCount}</span> : null}
            </button>
          );
        })}
      </div>

      {/* Row 3: Genre Chips */}
      <div className="chip-scroll mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
        <button
          type="button"
          className={`chip !px-3 !py-1.5 text-[0.68rem] min-h-[34px] ${
            genre === 'Semua' ? 'chip-active' : ''
          }`}
          onClick={() => onGenreChange('Semua')}
          aria-pressed={genre === 'Semua'}
        >
          SEMUA GENRE
          <span className="chip-count">{totalCount}</span>
        </button>

        {GENRES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`chip !px-3 !py-1.5 text-[0.68rem] min-h-[34px] ${
              genre === item.id ? 'chip-active' : ''
            }`}
            onClick={() => onGenreChange(item.id)}
            aria-pressed={genre === item.id}
          >
            <GenreIcon genre={item.id} size={12} />
            {item.label.toUpperCase()}
            <span className="chip-count">{genreCounts[item.id] ?? 0}</span>
          </button>
        ))}
      </div>

      {/* Row 4: Counter & Status */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-hub-line pt-2.5">
        <p className="text-xs text-hub-muted" aria-live="polite">
          Menampilkan <strong className="text-hub-text">{resultCount}</strong> dari{' '}
          <strong className="text-hub-text">{totalCount}</strong> game
          {quickFilter !== 'all' ? (
            <>
              {' '}
              · tab <strong className="text-hub-text">{quickFilterLabel}</strong>
            </>
          ) : null}
          {genre !== 'Semua' ? (
            <>
              {' '}
              · genre <strong className="text-hub-text">{genre}</strong>
            </>
          ) : null}
          {query.trim() ? (
            <>
              {' '}
              · pencarian <strong className="text-hub-text">“{query.trim()}”</strong>
            </>
          ) : null}
        </p>

        {hasActiveFilter ? (
          <button
            type="button"
            className="text-xs font-bold text-hub-crimson transition hover:text-hub-text"
            onClick={onReset}
          >
            Reset semua filter
          </button>
        ) : null}
      </div>
    </div>
  );
}
