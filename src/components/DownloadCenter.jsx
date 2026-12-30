import GameImage from './GameImage';
import { DownloadIcon } from './Icon';

const ASSETS = [
  {
    gameId: 'cyberpunk-2077',
    label: 'Banner Cyberpunk 2077',
    file: 'header.webp',
    filename: 'gamehub-cyberpunk-2077-banner.webp',
    note: 'Banner 16:9 · Resolusi tinggi',
  },
  {
    gameId: 'elden-ring',
    label: 'Cover Elden Ring',
    file: 'cover.webp',
    filename: 'gamehub-elden-ring-cover.webp',
    note: 'Cover potret · Resolusi tinggi',
  },
  {
    gameId: 'black-myth-wukong',
    label: 'Screenshot Black Myth: Wukong',
    file: 'ss-1.webp',
    filename: 'gamehub-black-myth-wukong-screenshot.webp',
    note: 'Tangkapan layar · Resolusi tinggi',
  },
  {
    gameId: 'baldurs-gate-3',
    label: "Banner Baldur's Gate 3",
    file: 'header.webp',
    filename: 'gamehub-baldurs-gate-3-banner.webp',
    note: 'Banner 16:9 · Resolusi tinggi',
  },
];

export default function DownloadCenter() {
  return (
    <section
      className="relative overflow-x-clip scroll-mt-20 border-t border-hub-line bg-hub-surface/55 py-7 sm:py-9"
      id="download"
      aria-labelledby="download-title"
    >
      <div className="hub-container relative z-[1]">
        <div className="download-card !p-5 sm:!p-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Galeri Artwork</p>
              <h2 className="mt-1 font-heading text-xl uppercase text-hub-text sm:text-2xl" id="download-title">
                UNDUH ARTWORK PILIHAN
              </h2>
            </div>
            <p className="max-w-lg text-xs leading-relaxed text-hub-muted">
              Simpan banner, cover, dan tangkapan layar resolusi tinggi langsung ke perangkat Anda.
            </p>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {ASSETS.map((asset) => {
              const href = `/images/games/${asset.gameId}/${asset.file}`;
              return (
                <a
                  key={asset.filename}
                  href={href}
                  download={asset.filename}
                  className="store-tile group !p-3"
                >
                  <div className="mb-2 aspect-[16/9] overflow-hidden rounded-lg border border-hub-line bg-hub-bg">
                    <GameImage
                      src={href}
                      alt={asset.label}
                      variant="wide"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <strong className="flex items-center justify-between gap-1.5 text-xs text-hub-text">
                    <span className="truncate">{asset.label}</span>
                    <DownloadIcon size={14} className="shrink-0 text-hub-crimson" />
                  </strong>
                  <span className="!text-[0.68rem]">{asset.note}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
