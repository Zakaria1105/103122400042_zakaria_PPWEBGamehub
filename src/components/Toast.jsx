import { useEffect } from 'react';
import { AlertIcon, CheckIcon, CloseIcon, InfoIcon } from './Icon';

const TONE_META = {
  success: { Icon: CheckIcon, color: 'text-hub-success' },
  error: { Icon: AlertIcon, color: 'text-hub-error' },
  info: { Icon: InfoIcon, color: 'text-hub-crimson' },
};

export default function Toast({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(onDismiss, 4800);
    return () => window.clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;
  const meta = TONE_META[toast.tone] ?? TONE_META.info;
  const ToneIcon = meta.Icon;

  return (
    <div className="toast" data-tone={toast.tone ?? 'info'} role="status" aria-live="polite">
      <span className={`mt-0.5 shrink-0 ${meta.color}`} aria-hidden="true">
        <ToneIcon size={17} />
      </span>
      <p className="flex-1 text-hub-text">{toast.message}</p>
      <button
        type="button"
        className="inline-grid min-h-[44px] min-w-[44px] -my-2 -mr-2 place-items-center rounded-lg p-1 text-hub-muted transition hover:bg-white/10 hover:text-white"
        onClick={onDismiss}
        aria-label="Tutup notifikasi"
      >
        <CloseIcon size={14} />
      </button>
    </div>
  );
}
