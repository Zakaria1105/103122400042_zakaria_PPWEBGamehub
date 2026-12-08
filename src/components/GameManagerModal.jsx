import { useState } from 'react';
import { useDialog } from '../hooks/useDialog';
import { GENRES } from '../data/games';
import { AlertIcon, CheckIcon, CloseIcon, PlusIcon, EditIcon } from './Icon';

const TAG_OPTIONS = ['BARU', 'POPULER', 'TRENDING', 'TERBARU', 'TERVERIFIKASI'];

function buildInitialState(game) {
  if (!game) {
    return {
      title: '',
      tagline: '',
      description: '',
      genres: ['Action'],
      developer: '',
      publisher: '',
      releaseISO: new Date().toISOString().slice(0, 10),
      platform: 'Windows PC',
      rating: '4.5',
      sizeGB: '40',
      popularity: '85',
      tag: 'BARU',
      isNew: true,
      isFeatured: false,
    };
  }

  return {
    title: game.title || '',
    tagline: game.tagline || '',
    description: game.description || '',
    genres: Array.isArray(game.genres) && game.genres.length > 0 ? [...game.genres] : ['Action'],
    developer: game.developer || '',
    publisher: game.publisher || '',
    releaseISO: game.releaseISO || '2025-01-01',
    platform: game.platform || 'Windows PC',
    rating: String(game.rating ?? 4.5),
    sizeGB: String(game.sizeGB ?? 40),
    popularity: String(game.popularity ?? 85),
    tag: game.tag || 'BARU',
    isNew: Boolean(game.isNew),
    isFeatured: Boolean(game.isFeatured),
  };
}

export default function GameManagerModal({
  mode = 'create',
  initialGame = null,
  submitting = false,
  onSubmit,
  onClose,
}) {
  const isEdit = mode === 'edit' && Boolean(initialGame);
  const { panelRef, closeRef } = useDialog(onClose);
  const [form, setForm] = useState(() => buildInitialState(initialGame));
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }
    if (serverError) setServerError('');
  };

  const toggleGenre = (genreId) => {
    setForm((current) => {
      const exists = current.genres.includes(genreId);
      const nextGenres = exists
        ? current.genres.filter((g) => g !== genreId)
        : [...current.genres, genreId];
      return { ...current, genres: nextGenres };
    });
    if (errors.genres) {
      setErrors((current) => {
        const next = { ...current };
        delete next.genres;
        return next;
      });
    }
  };

  const validate = () => {
    const next = {};
    if (form.title.trim().length < 2) next.title = 'Judul game minimal 2 karakter.';
    if (form.description.trim().length < 15) next.description = 'Deskripsi minimal 15 karakter.';
    if (form.genres.length === 0) next.genres = 'Pilih minimal 1 genre.';
    if (form.developer.trim().length < 2) next.developer = 'Nama developer minimal 2 karakter.';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(form.releaseISO)) next.releaseISO = 'Format tanggal harus YYYY-MM-DD.';

    const ratingNum = Number(form.rating);
    if (!Number.isFinite(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      next.rating = 'Rating harus antara 1.0 hingga 5.0.';
    }

    const sizeNum = Number(form.sizeGB);
    if (!Number.isFinite(sizeNum) || sizeNum < 1 || sizeNum > 500) {
      next.sizeGB = 'Ukuran instalasi harus antara 1 hingga 500 GB.';
    }

    return next;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const payload = {
      title: form.title.trim(),
      tagline: form.tagline.trim() || undefined,
      description: form.description.trim(),
      genres: form.genres,
      developer: form.developer.trim(),
      publisher: form.publisher.trim() || form.developer.trim(),
      releaseISO: form.releaseISO,
      platform: form.platform.trim() || 'Windows PC',
      rating: Number(form.rating),
      sizeGB: Number(form.sizeGB),
      popularity: Number(form.popularity) || 85,
      tag: form.tag,
      isNew: form.isNew,
      isFeatured: form.isFeatured,
    };

    try {
      setServerError('');
      await onSubmit(payload);
    } catch (err) {
      setServerError(err.message || 'Gagal menyimpan data ke backend NestJS.');
    }
  };

  return (
    <div
      className="modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !submitting) onClose();
      }}
      role="presentation"
    >
      <div
        className="modal-panel !w-[min(720px,100%)]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="manage-game-title"
        ref={panelRef}
        tabIndex={-1}
      >
        <div className="flex items-start justify-between gap-4 border-b border-hub-line p-5 sm:px-7">
          <div>
            <p className="eyebrow">{isEdit ? 'PATCH /games/:id' : 'POST /games'}</p>
            <h2 className="mt-1 font-heading text-xl text-hub-text sm:text-2xl" id="manage-game-title">
              {isEdit ? `EDIT GAME: ${initialGame.title}` : 'TAMBAH GAME BARU'}
            </h2>
            <p className="mt-1 text-xs text-hub-muted">
              Fasilitas pengelolaan CRUD untuk tugas NestJS + Prisma ORM (tersimpan permanen di PostgreSQL).
            </p>
          </div>

          <button
            type="button"
            className="modal-close !static shrink-0"
            onClick={onClose}
            disabled={submitting}
            aria-label="Tutup form kelola game"
            ref={closeRef}
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-7" noValidate>
          {serverError ? (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-hub-error/50 bg-hub-error/10 p-3.5 text-xs text-red-100"
            >
              <AlertIcon size={17} className="mt-0.5 shrink-0 text-hub-error" />
              <span>{serverError}</span>
            </div>
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="gm-title" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-hub-soft">
                Judul Game *
              </label>
              <input
                id="gm-title"
                type="text"
                className="field-input"
                value={form.title}
                onChange={(e) => updateField('title', e.target.value)}
                placeholder="Contoh: Hollow Knight: Silksong"
                aria-invalid={Boolean(errors.title)}
              />
              {errors.title ? <p className="field-error" role="alert">{errors.title}</p> : null}
            </div>

            <div>
              <label htmlFor="gm-tagline" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-hub-soft">
                Tagline
              </label>
              <input
                id="gm-tagline"
                type="text"
                className="field-input"
                value={form.tagline}
                onChange={(e) => updateField('tagline', e.target.value)}
                placeholder="Kalimat singkat ciri khas game"
              />
            </div>
          </div>

          <div>
            <label htmlFor="gm-desc" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-hub-soft">
              Deskripsi Lengkap * (min. 15 karakter)
            </label>
            <textarea
              id="gm-desc"
              rows={3}
              className="field-input resize-y"
              value={form.description}
              onChange={(e) => updateField('description', e.target.value)}
              placeholder="Tuliskan sinopsis gameplay dan daya tarik utama game…"
              aria-invalid={Boolean(errors.description)}
            />
            {errors.description ? <p className="field-error" role="alert">{errors.description}</p> : null}
          </div>

          <div>
            <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-hub-soft">
              Genre * (pilih minimal 1)
            </span>
            <div className="flex flex-wrap gap-2">
              {GENRES.map((item) => {
                const selected = form.genres.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleGenre(item.id)}
                    aria-pressed={selected}
                    className={`chip min-h-[36px] ${selected ? 'chip-active' : ''}`}
                  >
                    {selected ? <CheckIcon size={12} /> : null}
                    {item.label}
                  </button>
                );
              })}
            </div>
            {errors.genres ? <p className="field-error" role="alert">{errors.genres}</p> : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="gm-dev" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-hub-soft">
                Developer *
              </label>
              <input
                id="gm-dev"
                type="text"
                className="field-input"
                value={form.developer}
                onChange={(e) => updateField('developer', e.target.value)}
                placeholder="Contoh: Team Cherry"
                aria-invalid={Boolean(errors.developer)}
              />
              {errors.developer ? <p className="field-error" role="alert">{errors.developer}</p> : null}
            </div>

            <div>
              <label htmlFor="gm-pub" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-hub-soft">
                Publisher
              </label>
              <input
                id="gm-pub"
                type="text"
                className="field-input"
                value={form.publisher}
                onChange={(e) => updateField('publisher', e.target.value)}
                placeholder="Default mengikuti developer"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="gm-release" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-hub-soft">
                Tanggal Rilis *
              </label>
              <input
                id="gm-release"
                type="date"
                className="field-input"
                value={form.releaseISO}
                onChange={(e) => updateField('releaseISO', e.target.value)}
                aria-invalid={Boolean(errors.releaseISO)}
              />
              {errors.releaseISO ? <p className="field-error" role="alert">{errors.releaseISO}</p> : null}
            </div>

            <div>
              <label htmlFor="gm-rating" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-hub-soft">
                Rating (1–5) *
              </label>
              <input
                id="gm-rating"
                type="number"
                step="0.1"
                min="1"
                max="5"
                className="field-input"
                value={form.rating}
                onChange={(e) => updateField('rating', e.target.value)}
                aria-invalid={Boolean(errors.rating)}
              />
              {errors.rating ? <p className="field-error" role="alert">{errors.rating}</p> : null}
            </div>

            <div>
              <label htmlFor="gm-size" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-hub-soft">
                Ukuran (GB) *
              </label>
              <input
                id="gm-size"
                type="number"
                min="1"
                max="500"
                className="field-input"
                value={form.sizeGB}
                onChange={(e) => updateField('sizeGB', e.target.value)}
                aria-invalid={Boolean(errors.sizeGB)}
              />
              {errors.sizeGB ? <p className="field-error" role="alert">{errors.sizeGB}</p> : null}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="gm-platform" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-hub-soft">
                Platform
              </label>
              <input
                id="gm-platform"
                type="text"
                className="field-input"
                value={form.platform}
                onChange={(e) => updateField('platform', e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="gm-tag" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-hub-soft">
                Badge Tag
              </label>
              <select
                id="gm-tag"
                className="field-input bg-hub-surface"
                value={form.tag}
                onChange={(e) => updateField('tag', e.target.value)}
              >
                {TAG_OPTIONS.map((tag) => (
                  <option key={tag} value={tag} className="bg-[#0f0b10] text-[#faf5f7]">
                    {tag}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-5 rounded-xl border border-hub-line bg-hub-surface/60 px-4 py-3 text-xs text-hub-text">
            <label className="inline-flex cursor-pointer items-center gap-2.5">
              <input
                type="checkbox"
                checked={form.isNew}
                onChange={(e) => updateField('isNew', e.target.checked)}
                className="h-4 w-4 accent-[#e11d48]"
              />
              <span>Tampilkan di Rilis Baru</span>
            </label>

            <label className="inline-flex cursor-pointer items-center gap-2.5">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(e) => updateField('isFeatured', e.target.checked)}
                className="h-4 w-4 accent-[#e11d48]"
              />
              <span>Tampilkan di Featured Slider</span>
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-hub-line pt-4">
            <button
              type="button"
              className="btn btn-ghost btn-sm min-h-[44px]"
              onClick={onClose}
              disabled={submitting}
            >
              BATAL
            </button>
            <button
              type="submit"
              className="btn btn-sm min-h-[44px]"
              disabled={submitting}
            >
              {isEdit ? <EditIcon size={15} /> : <PlusIcon size={15} />}
              {submitting
                ? 'MENYIMPAN…'
                : isEdit
                  ? 'SIMPAN PERUBAHAN'
                  : 'TAMBAHKAN KE KATALOG'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
