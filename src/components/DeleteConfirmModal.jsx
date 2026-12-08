import { useDialog } from '../hooks/useDialog';
import { AlertIcon, CloseIcon, TrashIcon } from './Icon';

export default function DeleteConfirmModal({ game, deleting = false, onConfirm, onClose }) {
  const { panelRef, closeRef } = useDialog(onClose);

  if (!game) return null;

  return (
    <div
      className="modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !deleting) onClose();
      }}
      role="presentation"
    >
      <div
        className="modal-panel !w-[min(460px,100%)] p-6"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-modal-title"
        aria-describedby="delete-modal-desc"
        ref={panelRef}
        tabIndex={-1}
      >
        <div className="flex items-start justify-between gap-3">
          <span className="inline-grid h-12 w-12 place-items-center rounded-2xl border border-hub-error/45 bg-hub-error/15 text-hub-error">
            <AlertIcon size={22} />
          </span>
          <button
            type="button"
            className="modal-close !static"
            onClick={onClose}
            disabled={deleting}
            aria-label="Tutup konfirmasi hapus"
            ref={closeRef}
          >
            <CloseIcon size={17} />
          </button>
        </div>

        <h2 className="mt-4 font-heading text-xl text-hub-text" id="delete-modal-title">
          HAPUS GAME DARI KATALOG?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-hub-muted" id="delete-modal-desc">
          Kamu akan menghapus <strong className="text-hub-text">{game.title}</strong> melalui{' '}
          <code className="rounded bg-hub-surface px-1.5 py-0.5 text-xs text-hub-soft">
            DELETE /games/{game.id}
          </code>
          . Tindakan ini langsung menghapus data secara permanen dari database PostgreSQL.
        </p>

        <div className="mt-6 flex flex-wrap justify-end gap-2.5 border-t border-hub-line pt-4">
          <button
            type="button"
            className="btn btn-ghost btn-sm min-h-[44px]"
            onClick={onClose}
            disabled={deleting}
          >
            BATAL
          </button>
          <button
            type="button"
            className="btn btn-danger btn-sm min-h-[44px]"
            onClick={onConfirm}
            disabled={deleting}
          >
            <TrashIcon size={15} />
            {deleting ? 'MENGHAPUS…' : 'YA, HAPUS GAME'}
          </button>
        </div>
      </div>
    </div>
  );
}
