import { useState } from 'react';
import { useDialog } from '../hooks/useDialog';
import { GENRES } from '../data/games';
import { generateGameDraft } from '../services/aiApi';
import {
  AlertIcon,
  CheckIcon,
  CloseIcon,
  EditIcon,
  PlusIcon,
  ShieldIcon,
  SparkleIcon,
} from './Icon';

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
  onAuthExpired,
  onClose,
}) {
  const isEdit = mode === 'edit' && Boolean(initialGame);
  const { panelRef, closeRef } = useDialog(onClose);
  const [form, setForm] = useState(() => buildInitialState(initialGame));
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [aiRawText, setAiRawText] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiDraftMeta, setAiDraftMeta] = useState(null);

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

  /**
   * Meminta draf terstruktur dari backend POST /ai/game-draft (JWT Protected).
   * HUMAN-IN-THE-LOOP: Hasil AI HANYA mengisi state input form sebagai draf
   * dan TIDAK PERNAH memanggil POST /games secara otomatis.
   */
  const handleGenerateDraft = async () => {
    const trimmed = aiRawText.trim();
    if (trimmed.length < 5) {
      setAiError('Tuliskan minimal 5 karakter catatan singkat tentang game PC terlebih dahulu.');
      return;
    }
    if (trimmed.length > 1000) {
      setAiError('Catatan game maksimal 1000 karakter.');
      return;
    }

    setAiLoading(true);
    setAiError('');
    setServerError('');

    try {
      const result = await generateGameDraft(trimmed);
      const draft = result?.draft;
      if (!draft || typeof draft !== 'object') {
        throw new Error('Respons AI tidak memuat objek draf game yang valid.');
      }

      setForm((current) => ({
        ...current,
        title: draft.title ?? current.title,
        tagline: draft.tagline ?? current.tagline,
        description: draft.description ?? current.description,
        genres:
          Array.isArray(draft.genres) && draft.genres.length > 0
            ? [...draft.genres]
            : current.genres,
        developer: draft.developer ?? current.developer,
        publisher: draft.publisher ?? draft.developer ?? current.publisher,
        releaseISO: draft.releaseISO ?? current.releaseISO,
        platform: draft.platform ?? current.platform,
        rating: draft.rating !== undefined ? String(draft.rating) : current.rating,
        sizeGB: draft.sizeGB !== undefined ? String(draft.sizeGB) : current.sizeGB,
        popularity:
          draft.popularity !== undefined ? String(draft.popularity) : current.popularity,
        tag: draft.tag ?? current.tag,
        isNew: typeof draft.isNew === 'boolean' ? draft.isNew : current.isNew,
        isFeatured:
          typeof draft.isFeatured === 'boolean' ? draft.isFeatured : current.isFeatured,
      }));
      setErrors({});
      setAiDraftMeta({
        provider: result.provider || 'ai',
        model: result.model || '',
        usedFallback: Boolean(result.usedFallback),
        warnings: Array.isArray(result.warnings) ? result.warnings : [],
      });
    } catch (err) {
      if (err?.status === 401) {
        onAuthExpired?.(err.message);
        return;
      }
      setAiError(
        err.message ||
          'Gagal menyiapkan draf otomatis saat ini. Silakan coba lagi atau isi form secara manual.',
      );
    } finally {
      setAiLoading(false);
    }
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
      setServerError(err.message || 'Gagal menyimpan data game. Silakan coba lagi.');
    }
  };

  return (
    <div
      className="modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !submitting && !aiLoading) onClose();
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
            <p className="eyebrow">
              {isEdit ? 'PERBARUI DATA GAME' : 'KELOLA KATALOG GAMEHUB'}
            </p>
            <h2 className="mt-1 font-heading text-xl text-hub-text sm:text-2xl" id="manage-game-title">
              {isEdit ? `EDIT GAME: ${initialGame.title}` : 'TAMBAH GAME BARU'}
            </h2>
            <p className="mt-1 text-xs text-hub-muted">
              {isEdit
                ? 'Perbarui detail game di bawah ini lalu simpan perubahan ke katalog.'
                : 'Isi detail game secara manual atau gunakan Asisten AI Pengisi Draf untuk mempercepat pengisian.'}
            </p>
          </div>

          <button
            type="button"
            className="modal-close !static shrink-0"
            onClick={onClose}
            disabled={submitting || aiLoading}
            aria-label="Tutup form kelola game"
            ref={closeRef}
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-7" noValidate>
          {!isEdit ? (
            <section
              aria-labelledby="ai-draft-heading"
              className="rounded-2xl border border-hub-accent/35 bg-gradient-to-br from-hub-accent/[0.11] via-white/[0.03] to-black/35 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-grid h-7 w-7 place-items-center rounded-lg border border-hub-accent/45 bg-hub-accent/20 text-hub-crimson">
                    <SparkleIcon size={15} />
                  </span>
                  <div>
                    <h3
                      id="ai-draft-heading"
                      className="font-heading text-xs tracking-[0.12em] text-hub-text uppercase"
                    >
                      ASISTEN AI PENGISI DRAF
                    </h3>
                    <p className="text-[0.68rem] text-hub-muted">
                      Masukkan catatan singkat game untuk menyiapkan draf otomatis di kolom form
                    </p>
                  </div>
                </div>
                <span className="badge badge-genre">
                  <ShieldIcon size={11} /> ASISTEN AI
                </span>
              </div>

              <div className="mt-3">
                <label
                  htmlFor="gm-ai-raw"
                  className="mb-1.5 flex items-center justify-between text-[0.7rem] font-bold uppercase tracking-wider text-hub-soft"
                >
                  <span>Catatan singkat tentang game PC</span>
                  <span className="font-mono text-[0.66rem] text-hub-muted">
                    {aiRawText.length}/1000
                  </span>
                </label>
                <textarea
                  id="gm-ai-raw"
                  rows={3}
                  maxLength={1000}
                  className="field-input resize-y text-xs"
                  value={aiRawText}
                  disabled={aiLoading || submitting}
                  onChange={(e) => {
                    setAiRawText(e.target.value);
                    if (aiError) setAiError('');
                  }}
                  placeholder="Contoh: Hollow Knight Silksong, game action adventure metroidvania buatan Team Cherry, rilis 2025, ukuran 12 GB, rating 4.9, pergerakan akrobatik bersama Hornet."
                />
              </div>

              {aiError ? (
                <div
                  role="alert"
                  className="mt-3 flex items-start gap-2.5 rounded-xl border border-hub-error/50 bg-hub-error/15 p-3 text-xs leading-relaxed text-red-100"
                >
                  <AlertIcon size={16} className="mt-0.5 shrink-0 text-hub-error" />
                  <span>{aiError}</span>
                </div>
              ) : null}

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5">
                <p className="text-[0.68rem] leading-relaxed text-hub-muted">
                  Draf hanya mengisi kolom form dan tidak disimpan otomatis sebelum Anda menekan tombol Simpan.
                </p>
                <button
                  type="button"
                  className="btn btn-outline btn-sm min-h-[42px]"
                  onClick={handleGenerateDraft}
                  disabled={aiLoading || submitting}
                >
                  <SparkleIcon size={14} />
                  {aiLoading ? 'MENYIAPKAN DRAF…' : 'BUAT DRAF OTOMATIS'}
                </button>
              </div>
            </section>
          ) : null}

          {!isEdit && aiDraftMeta ? (
            <div
              role="status"
              className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
                aiDraftMeta.usedFallback
                  ? 'border-amber-400/45 bg-amber-500/10 text-amber-100'
                  : 'border-hub-accent/45 bg-hub-accent/12 text-hub-soft'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="inline-flex items-center gap-2 font-bold text-hub-text">
                  <SparkleIcon size={14} className="text-hub-crimson" />
                  Draf diisi oleh AI — silakan tinjau dan sesuaikan sebelum menyimpan.
                </p>
                {aiDraftMeta.usedFallback ? (
                  <span className="rounded-full border border-amber-300/30 bg-black/30 px-2.5 py-0.5 text-[0.65rem] font-semibold text-amber-200">
                    Perlu peninjauan
                  </span>
                ) : null}
              </div>
              {aiDraftMeta.warnings.length > 0 ? (
                <ul className="mt-2 list-disc space-y-0.5 pl-5 text-[0.7rem] text-amber-100/90">
                  {aiDraftMeta.warnings.map((warning) => (
                    <li key={warning}>{warning}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}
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
              disabled={submitting || aiLoading}
            >
              BATAL
            </button>
            <button
              type="submit"
              className="btn btn-sm min-h-[44px]"
              disabled={submitting || aiLoading}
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
