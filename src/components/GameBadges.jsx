import { BoltIcon, CheckIcon, FlameIcon, SparkleIcon, StarIcon, ArrowUpIcon } from './Icon';

const TAG_STYLES = {
  POPULER: { className: 'badge-popular', Icon: FlameIcon },
  TRENDING: { className: 'badge-trending', Icon: BoltIcon },
  BARU: { className: 'badge-new', Icon: SparkleIcon },
  TERVERIFIKASI: { className: 'badge-verified', Icon: CheckIcon },
  TERBARU: { className: 'badge-updated', Icon: ArrowUpIcon },
};

export function TagBadge({ tag }) {
  if (!tag) return null;
  const style = TAG_STYLES[tag] ?? { className: 'badge-genre', Icon: null };
  const BadgeIcon = style.Icon;
  return (
    <span className={`badge ${style.className}`}>
      {BadgeIcon ? <BadgeIcon size={12} /> : null}
      {tag}
    </span>
  );
}

export function RatingBadge({ rating, source = 'Editorial GAMEHUB', className = '' }) {
  const safeRating = Number.isFinite(Number(rating)) ? Number(rating) : 0;
  return (
    <span
      className={`badge badge-rating ${className}`.trim()}
      title={`Rating ${safeRating.toFixed(1)} / 5 — ${source}`}
    >
      <StarIcon size={11} filled />
      <span className="sr-only">Rating </span>
      {safeRating.toFixed(1)}
    </span>
  );
}

export function GenreBadge({ children }) {
  return <span className="badge badge-genre">{children}</span>;
}
