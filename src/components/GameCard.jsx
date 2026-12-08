import GameImage from './GameImage';
import { GenreBadge, RatingBadge, TagBadge } from './GameBadges';
import { EditIcon, HeartIcon, InfoIcon, TrashIcon } from './Icon';

export default function GameCard({
  game,
  index = 0,
  isFavorite,
  onToggleFavorite,
  onOpen,
  onEdit,
  onDelete,
}) {
  return (
    <article
      className="game-card tilt-card group"
      data-tilt
      style={{ '--delay': `${Math.min(index, 11) * 40}ms` }}
    >
      <div className="cover cover-portrait">
        <GameImage
          src={game.cover}
          alt={`Cover resmi ${game.title} (artwork lokal GAMEHUB)`}
          variant="cover"
          width="300"
          height="450"
        />
        <TagBadge tag={game.tag} />
        <RatingBadge rating={game.rating} source={game.ratingSource} />

        <div className="cover-overlay">
          <GameImage
            src={game.capsule || game.banner}
            alt=""
            className="max-w-[170px] rounded-lg"
            width="231"
            height="87"
          />
          <p className="overlay-info">
            {game.developer} · {game.platform}
          </p>
          <button type="button" className="btn btn-sm min-h-[44px]" onClick={() => onOpen(game.id)}>
            LIHAT DETAIL
          </button>
        </div>
      </div>

      <div className="card-body">
        <h3 className="card-title text-hub-text" title={game.title}>
          {game.title}
        </h3>
        <div className="mt-1 flex items-center justify-between gap-2">
          <GenreBadge>{game.genreLabel}</GenreBadge>
          <span className="text-[0.68rem] font-semibold text-hub-muted">{game.sizeLabel}</span>
        </div>

        <p className="card-desc mt-2 line-clamp-2 text-xs leading-relaxed text-hub-muted">
          {game.shortDescription || game.description}
        </p>

        <div className="card-actions mt-4 flex items-center gap-2">
          <button
            type="button"
            className="btn btn-sm flex-1 min-h-[44px]"
            onClick={() => onOpen(game.id)}
          >
            <InfoIcon size={14} />
            DETAIL
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={() => onToggleFavorite(game.id)}
            aria-pressed={isFavorite}
            aria-label={isFavorite ? `Hapus ${game.title} dari favorit` : `Tambahkan ${game.title} ke favorit`}
          >
            <HeartIcon size={17} filled={isFavorite} />
          </button>

          {onEdit ? (
            <button
              type="button"
              className="icon-btn"
              onClick={() => onEdit(game)}
              aria-label={`Ubah data ${game.title}`}
              title={`Edit ${game.title}`}
            >
              <EditIcon size={16} />
            </button>
          ) : null}

          {onDelete ? (
            <button
              type="button"
              className="icon-btn hover:!border-hub-error/70 hover:!bg-hub-error/15 hover:!text-red-200"
              onClick={() => onDelete(game)}
              aria-label={`Hapus ${game.title}`}
              title={`Hapus ${game.title}`}
            >
              <TrashIcon size={16} />
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
