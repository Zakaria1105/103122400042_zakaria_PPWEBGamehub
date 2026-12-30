import { useState } from 'react';
import { getGameGenres } from '../utils/catalogHelpers';
import { useDialog } from '../hooks/useDialog';
import GameImage from './GameImage';
import { GenreBadge, RatingBadge, TagBadge } from './GameBadges';
import { AlertIcon, CheckIcon, CloseIcon, DownloadIcon, EditIcon, HeartIcon, TrashIcon } from './Icon';

const TABS = [
  { id: 'info', label: 'Informasi' },
  { id: 'specs', label: 'Spesifikasi' },
  { id: 'gallery', label: 'Screenshot' },
];

const REQ_ROWS = [
  ['os', 'OS'],
  ['processor', 'Prosesor'],
  ['ram', 'RAM'],
  ['gpu', 'GPU'],
  ['directx', 'DirectX'],
  ['storage', 'Penyimpanan'],
];

function RequirementTable({ title, requirements, idSuffix }) {
  const safeReq = requirements ?? {};
  return (
    <div className="rounded-2xl border border-hub-line bg-white/[0.03] p-4">
      <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-hub-crimson" id={`${idSuffix}-title`}>
        {title}
      </h3>
      <table className="req-table mt-2" aria-labelledby={`${idSuffix}-title`}>
        <tbody>
          {REQ_ROWS.map(([key, label]) => (
            <tr key={key}>
              <th scope="row">{label}</th>
              <td>{safeReq[key] || 'Belum diisi'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function GameDetailsModal({
  game,
  onClose,
  isFavorite,
  onToggleFavorite,
  onOpenLightbox,
  onEdit,
  onDelete,
}) {
  const [tab, setTab] = useState('info');
  const { panelRef, closeRef } = useDialog(onClose);

  const features = Array.isArray(game.features) ? game.features : [];
  const screenshots = Array.isArray(game.screenshots) ? game.screenshots : [];
  const genrePills = getGameGenres(game);
  const safeCoverHref = game.cover
    ? /^https?:\/\//i.test(game.cover) || game.cover.startsWith('/')
      ? game.cover
      : `/${game.cover.replace(/^\.?\//, '')}`
    : '/images/fallback/fallback-cover.svg';
  const requirements = game.requirements ?? {
    verified: false,
    source: 'Data katalog GAMEHUB',
    minimum: {},
    recommended: {},
  };

  const handleTabKeyDown = (event) => {
    const currentIndex = TABS.findIndex((item) => item.id === tab);
    const lastIndex = TABS.length - 1;
    let nextIndex = null;

    if (event.key === 'ArrowRight') nextIndex = currentIndex === lastIndex ? 0 : currentIndex + 1;
    else if (event.key === 'ArrowLeft') nextIndex = currentIndex === 0 ? lastIndex : currentIndex - 1;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = lastIndex;

    if (nextIndex === null) return;
    event.preventDefault();
    const nextTab = TABS[nextIndex];
    setTab(nextTab.id);
    document.getElementById(`tab-${nextTab.id}`)?.focus();
  };

  return (
    <div
      className="modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="game-modal-title"
        ref={panelRef}
        tabIndex={-1}
      >
        <div className="pointer-events-none sticky top-3 z-20 flex h-0 justify-end pr-3">
          <button
            type="button"
            className="modal-close !static pointer-events-auto"
            onClick={onClose}
            aria-label="Tutup detail game"
            ref={closeRef}
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="modal-banner">
          <GameImage
            src={game.banner || game.cover}
            alt={`Banner resmi ${game.title}`}
            width="460"
            height="215"
            loading="lazy"
          />
        </div>

        <div className="p-5 sm:p-7">
          <div className="badge-row">
            {genrePills.length > 0 ? (
              genrePills.map((g) => <GenreBadge key={g}>{g}</GenreBadge>)
            ) : (
              <GenreBadge>{game.genreLabel}</GenreBadge>
            )}
            <RatingBadge rating={game.rating} source={game.ratingSource} />
            <TagBadge tag={game.tag} />
            <span className="badge badge-verified">
              <CheckIcon size={11} /> KATALOG RESMI
            </span>
          </div>

          <h2 className="mt-3 font-heading text-2xl leading-tight text-hub-text sm:text-3xl" id="game-modal-title">
            {game.title}
          </h2>
          {game.tagline ? <p className="mt-1 text-sm font-semibold text-hub-crimson">{game.tagline}</p> : null}
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-hub-muted">{game.description}</p>

          <dl className="fact-list fact-list-3 mt-5 rounded-2xl border border-hub-line bg-white/[0.03] p-4">
            <div>
              <dt>Developer</dt>
              <dd>{game.developer}</dd>
            </div>
            <div>
              <dt>Publisher</dt>
              <dd>{game.publisher || game.developer}</dd>
            </div>
            <div>
              <dt>Rilis</dt>
              <dd>{game.releaseDate || game.releaseISO}</dd>
            </div>
            <div>
              <dt>Platform</dt>
              <dd>{game.platform}</dd>
            </div>
            <div>
              <dt>Ukuran</dt>
              <dd>{game.sizeLabel || `${game.sizeGB} GB`}</dd>
            </div>
            <div>
              <dt>Rating</dt>
              <dd>{Number(game.rating || 0).toFixed(1)} / 5</dd>
            </div>
          </dl>

          <div
            className="mt-6 flex flex-wrap gap-2 border-b border-hub-line pb-3 modal-tabs"
            role="tablist"
            aria-label="Bagian detail game"
            onKeyDown={handleTabKeyDown}
          >
            {TABS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={tab === item.id}
                aria-controls={`panel-${item.id}`}
                tabIndex={tab === item.id ? 0 : -1}
                className="modal-tab min-h-[44px]"
                onClick={() => setTab(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          {tab === 'info' ? (
            <div className="mt-4" role="tabpanel" id="panel-info" aria-labelledby="tab-info" tabIndex={0}>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-hub-crimson">Fitur utama</h3>
              {features.length > 0 ? (
                <ul className="mt-3 grid gap-2 text-sm text-hub-text/90 sm:grid-cols-2">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <CheckIcon size={15} className="mt-0.5 shrink-0 text-hub-success" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-xs text-hub-muted">Belum ada daftar fitur tambahan untuk judul ini.</p>
              )}
              <div className="mt-5 rounded-xl border border-hub-line bg-hub-surface/65 p-4 text-xs leading-relaxed text-hub-muted">
                <strong className="text-hub-text">Informasi Katalog.</strong> Seluruh deskripsi,
                spesifikasi sistem, dan galeri visual disajikan secara terkurasi di platform GAMEHUB.
              </div>
            </div>
          ) : null}

          {tab === 'specs' ? (
            <div className="mt-4" role="tabpanel" id="panel-specs" aria-labelledby="tab-specs" tabIndex={0}>
              <div className="grid gap-5 lg:grid-cols-2">
                <RequirementTable
                  title="Persyaratan minimum"
                  requirements={requirements.minimum}
                  idSuffix={`min-${game.id}`}
                />
                <RequirementTable
                  title="Persyaratan rekomendasi"
                  requirements={requirements.recommended}
                  idSuffix={`rec-${game.id}`}
                />
              </div>

              {requirements.verified ? (
                <p className="req-note">
                  Sumber: {requirements.source}. Spesifikasi dapat berubah lewat pembaruan; cek sumber
                  resmi untuk data terkini.
                </p>
              ) : (
                <p className="req-warning flex items-start gap-2" role="note">
                  <AlertIcon size={16} className="mt-0.5 shrink-0" />
                  <span>
                    Spesifikasi sistem untuk judul ini bersifat estimasi awal dan dapat berubah
                    mengikuti pembaruan resmi pengembang.
                  </span>
                </p>
              )}
            </div>
          ) : null}

          {tab === 'gallery' ? (
            <div className="mt-4" role="tabpanel" id="panel-gallery" aria-labelledby="tab-gallery" tabIndex={0}>
              {screenshots.length > 0 ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  {screenshots.map((shot, index) => (
                    <button
                      key={shot.src}
                      type="button"
                      className="shot group text-left"
                      onClick={() => onOpenLightbox(screenshots, index, game.title)}
                      aria-label={`Perbesar ${shot.alt}`}
                    >
                      <GameImage src={shot.src} alt={shot.alt} width="800" height="500" />
                      <span className="pointer-events-none absolute inset-0 grid place-items-center bg-black/0 text-transparent transition group-hover:bg-black/40 group-hover:text-white">
                        <span className="text-xs font-bold uppercase tracking-[0.14em]">Perbesar</span>
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-hub-muted">Belum ada screenshot lokal untuk game ini.</p>
              )}
            </div>
          ) : null}

          <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-hub-line pt-4">
            <button
              type="button"
              className={`btn btn-sm min-h-[42px] ${isFavorite ? 'btn-outline' : ''}`}
              onClick={() => onToggleFavorite(game.id)}
              aria-pressed={isFavorite}
            >
              <HeartIcon size={15} filled={isFavorite} />
              {isFavorite ? 'HAPUS FAVORIT' : 'TAMBAH FAVORIT'}
            </button>

            <a
              className="btn btn-outline btn-sm min-h-[42px]"
              href={safeCoverHref}
              download={`gamehub-${game.id}-cover.webp`}
            >
              <DownloadIcon size={15} />
              UNDUH COVER
            </a>

            {onEdit ? (
              <button
                type="button"
                className="btn btn-outline btn-sm min-h-[42px]"
                onClick={() => {
                  onClose();
                  onEdit(game);
                }}
              >
                <EditIcon size={14} />
                EDIT GAME
              </button>
            ) : null}

            {onDelete ? (
              <button
                type="button"
                className="btn btn-danger btn-sm min-h-[42px]"
                onClick={() => {
                  onClose();
                  onDelete(game);
                }}
              >
                <TrashIcon size={14} />
                HAPUS
              </button>
            ) : null}

            <button type="button" className="btn btn-ghost btn-sm ml-auto min-h-[42px]" onClick={onClose}>
              TUTUP
            </button>
          </div>
          <p className="mt-3 text-[0.68rem] leading-relaxed text-hub-muted">
            GAMEHUB adalah platform kurasi dan informasi game PC. Tombol unduh di atas hanya
            menyimpan gambar cover game.
          </p>
        </div>
      </div>
    </div>
  );
}
