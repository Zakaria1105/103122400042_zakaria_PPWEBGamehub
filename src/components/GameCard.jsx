import { getGameGenres } from '../utils/catalogHelpers';
import GameImage from './GameImage';
import { GenreBadge, RatingBadge, TagBadge } from './GameBadges';
import { EditIcon, HeartIcon, InfoIcon, TrashIcon } from './Icon';

export default function GameCard({
  game,
  index = 0,
  isFavorite,
  isAuthenticated = false,
  onToggleFavorite,
  onOpen,
  onEdit,
  onDelete,
}) {
  const genrePills = getGameGenres(game);
  const visibleGenres = genrePills.slice(0, 2);
  const extraGenreCount = Math.max(0, genrePills.length - visibleGenres.length);

  return (
    <article
      className="game-card group"
      style={{ '--delay': `${Math.min(index, 11) * 30}ms` }}
    >
      {/* Uniform 16:9 Steam Storefront Media */}
      <div className="cover cover-wide relative">
        <button
          type="button"
          onClick={() => onOpen(game.id)}
          className="block h-full w-full text-left focus-visible:outline-none"
          aria-label={`Buka detail ${game.title}`}
        >
          <GameImage
            src={game.banner || game.cover}
            alt={`Banner ${game.title} (artwork lokal GAMEHUB)`}
            variant="wide"
            width="460"
            height="259"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </button>

        <TagBadge tag={game.tag} />
        <RatingBadge rating={game.rating} source={game.ratingSource} />
      </div>

      <div className="card-body">
        <button
          type="button"
          onClick={() => onOpen(game.id)}
          className="text-left transition hover:text-hub-crimson"
        >
          <h3 className="card-title text-hub-text group-hover:text-hub-soft" title={game.title}>
            {game.title}
          </h3>
        </button>

        <p className="truncate text-[0.68rem] font-semibold text-hub-muted">
          {game.developer} · {game.releaseDate}
        </p>

        <div className="mt-1 flex flex-wrap items-center justify-between gap-1.5">
          <div className="flex flex-wrap items-center gap-1">
            {visibleGenres.map((genreName) => (
              <GenreBadge key={genreName}>{genreName}</GenreBadge>
            ))}
            {extraGenreCount > 0 ? (
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[0.6rem] font-bold text-hub-muted">
                +{extraGenreCount}
              </span>
            ) : null}
          </div>
          <span className="shrink-0 text-[0.68rem] font-semibold text-hub-muted">
            {game.sizeLabel}
          </span>
        </div>

        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-hub-muted">
          {game.shortDescription || game.description}
        </p>

        <div className="card-actions mt-auto flex items-center gap-1.5 pt-2.5">
          <button
            type="button"
            className="btn btn-sm flex-1 min-h-[38px] !py-1.5"
            onClick={() => onOpen(game.id)}
          >
            <InfoIcon size={13} />
            DETAIL
          </button>

          <button
            type="button"
            className="icon-btn !h-[38px] !w-[38px] !min-h-[38px] !min-w-[38px]"
            onClick={() => onToggleFavorite(game.id)}
            aria-pressed={isFavorite}
            aria-label={
              isFavorite
                ? `Hapus ${game.title} dari favorit`
                : `Tambahkan ${game.title} ke favorit`
            }
          >
            <HeartIcon size={16} filled={isFavorite} />
          </button>

          {isAuthenticated && onEdit ? (
            <button
              type="button"
              className="icon-btn !h-[38px] !w-[38px] !min-h-[38px] !min-w-[38px]"
              onClick={() => onEdit(game)}
              aria-label={`Ubah data ${game.title}`}
              title={`Edit ${game.title}`}
            >
              <EditIcon size={15} />
            </button>
          ) : null}

          {isAuthenticated && onDelete ? (
            <button
              type="button"
              className="icon-btn !h-[38px] !w-[38px] !min-h-[38px] !min-w-[38px] hover:!border-hub-error/70 hover:!bg-hub-error/15 hover:!text-red-200"
              onClick={() => onDelete(game)}
              aria-label={`Hapus ${game.title}`}
              title={`Hapus ${game.title}`}
            >
              <TrashIcon size={15} />
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
