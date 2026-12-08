import GameImage from './GameImage';
import { DownloadIcon } from './Icon';

const ASSETS = [
  {
    gameId: 'cyberpunk-2077',
    label: 'Banner Cyberpunk 2077',
    file: 'header.webp',
    filename: 'gamehub-cyberpunk-2077-banner.webp',
    note: 'Banner lanskap · WebP lokal',
  },
  {
    gameId: 'elden-ring',
    label: 'Cover Elden Ring',
    file: 'cover.webp',
    filename: 'gamehub-elden-ring-cover.webp',
    note: 'Cover potret · WebP lokal',
  },
  {
    gameId: 'black-myth-wukong',
    label: 'Screenshot Black Myth: Wukong',
    file: 'ss-1.webp',
    filename: 'gamehub-black-myth-wukong-screenshot.webp',
    note: 'Screenshot 16:9 · WebP lokal',
  },
];

export default function DownloadCenter({ games = [] }) {
  return (
    <section
      className="relative overflow-x-clip scroll-mt-24 border-y border-hub-line bg-hub-surface/60 py-16 sm:py-20"
      id="download"
      aria-labelledby="download-title"
      data-reveal
    >
      <div
        className="ambient-orb left-[25%] top-[-10%] h-[320px] w-[320px]"
        style={{ background: 'rgba(225, 29, 72, 0.14)' }}
        aria-hidden="true"
      />
      <div className="hub-container relative z-[1]">
        <div className="download-card">
          <p className="eyebrow justify-center flex">Pusat aset gambar lokal</p>
          <h2 className="section-title section-title-center" id="download-title">
            UNDUH ARTWORK GAMEHUB
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-hub-muted">
            Semua artwork katalog tersimpan lokal di proyek ini. Kamu dapat mengunduh file gambar
            banner, cover, atau screenshot WebP secara langsung. Fitur ini khusus untuk aset gambar
            — bukan file instalasi game.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {ASSETS.map((asset) => {
              const matched = games.find((g) => g.id === asset.gameId);
              const href = `images/games/${asset.gameId}/${asset.file}`;
              return (
                <a
                  key={asset.filename}
                  href={href}
                  download={asset.filename}
                  className="store-tile group"
                >
                  <div className="mb-3 aspect-[16/9] overflow-hidden rounded-xl border border-hub-line bg-hub-bg">
                    <GameImage
                      src={href}
                      alt={asset.label}
                      variant="wide"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <strong className="flex items-center justify-between gap-2 text-hub-text">
                    <span className="truncate">{matched ? asset.label : asset.label}</span>
                    <DownloadIcon size={16} className="shrink-0 text-hub-crimson" />
                  </strong>
                  <span>{asset.note}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
