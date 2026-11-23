import { useMemo } from 'react';
import { GALLERY_IDS } from '../data/games';
import GameImage from './GameImage';
import { ImageIcon } from './Icon';

export default function ScreenshotGallery({ games = [], onOpenLightbox }) {
  const shots = useMemo(() => {
    const preferred = GALLERY_IDS.map((id) => games.find((g) => g.id === id)).filter(Boolean);
    const sourceGames = preferred.length > 0 ? preferred : games.slice(0, 6);
    return sourceGames.flatMap((game) =>
      (game.screenshots ?? [])
        .slice(0, 2)
        .map((shot, shotIndex) => ({ ...shot, shotIndex, game })),
    );
  }, [games]);

  if (shots.length === 0) return null;

  return (
    <section className="py-16 sm:py-20" id="gallery" aria-labelledby="gallery-title" data-reveal>
      <div className="hub-container">
        <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Lihat lebih dekat</p>
            <h2 className="section-title" id="gallery-title">
              GALERI GAME
            </h2>
          </div>
          <span className="editorial-note flex items-center gap-1.5">
            <ImageIcon size={14} /> Klik gambar untuk memperbesar · dukungan navigasi keyboard
          </span>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shots.map((shot) => (
            <figure
              key={`${shot.game.id}-${shot.src}`}
              className="shot group transition duration-300 hover:border-hub-accent/65 hover:shadow-[0_14px_34px_rgba(124,58,237,0.22)]"
              onClick={() => onOpenLightbox(shot.game.screenshots, shot.shotIndex, shot.game.title)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  onOpenLightbox(shot.game.screenshots, shot.shotIndex, shot.game.title);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Perbesar screenshot ${shot.game.title} ${shot.shotIndex + 1}`}
            >
              <GameImage src={shot.src} alt={shot.alt} width="800" height="500" />
              <figcaption>
                <span className="truncate">{shot.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
