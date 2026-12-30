import { useMemo } from 'react';
import { GALLERY_IDS } from '../data/games';
import GameImage from './GameImage';
import { ImageIcon } from './Icon';

export default function ScreenshotGallery({ games = [], onOpenLightbox }) {
  const shots = useMemo(() => {
    const preferred = GALLERY_IDS.map((id) => games.find((g) => g.id === id)).filter(Boolean);
    const sourceGames = preferred.length > 0 ? preferred : games.slice(0, 6);
    return sourceGames
      .flatMap((game) =>
        (game.screenshots ?? [])
          .slice(0, 2)
          .map((shot, shotIndex) => ({ ...shot, shotIndex, game })),
      )
      .slice(0, 8);
  }, [games]);

  if (shots.length === 0) return null;

  return (
    <section
      className="scroll-mt-20 py-7 sm:py-9"
      id="gallery"
      aria-labelledby="gallery-title"
    >
      <div className="hub-container">
        <header className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">Tangkapan Layar Gameplay</p>
            <h2 className="mt-1 font-heading text-xl uppercase text-hub-text sm:text-2xl" id="gallery-title">
              GALERI GAMEPLAY
            </h2>
          </div>
          <span className="editorial-note flex items-center gap-1.5">
            <ImageIcon size={14} /> Klik gambar untuk lightbox · navigasi panah keyboard
          </span>
        </header>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {shots.map((shot) => (
            <figure
              key={`${shot.game.id}-${shot.src}`}
              className="shot group"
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
