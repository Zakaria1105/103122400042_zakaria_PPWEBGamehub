import { useState } from 'react';
import { useDialog } from '../hooks/useDialog';
import {
  AlertIcon,
  CheckIcon,
  CloseIcon,
  LockIcon,
  LogoutIcon,
  RefreshIcon,
  ShieldIcon,
  UserIcon,
} from './Icon';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

export default function LoginModal({
  onClose,
  user = null,
  isAuthenticated = false,
  initialMode = 'login',
  reason = '',
  onLogin,
  onRegister,
  onLogout,
  onRefreshProfile,
  onSuccess,
}) {
  const { panelRef, closeRef } = useDialog(onClose);
  const [mode, setMode] = useState(initialMode === 'register' ? 'register' : 'login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setErrors({});
    setServerError('');
    setStatusMessage('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (mode === 'register' && name.trim().length < 2) {
      nextErrors.name = 'Nama lengkap minimal 2 karakter.';
    }

    if (!email.trim()) nextErrors.email = 'Email wajib diisi.';
    else if (!EMAIL_PATTERN.test(email.trim())) nextErrors.email = 'Format email belum valid.';

    if (!password) nextErrors.password = 'Kata sandi wajib diisi.';
    else if (password.length < 8) nextErrors.password = 'Kata sandi minimal 8 karakter.';

    if (mode === 'register' && confirmPassword !== password) {
      nextErrors.confirmPassword = 'Konfirmasi kata sandi tidak cocok.';
    }

    setErrors(nextErrors);
    setServerError('');
    setStatusMessage('');

    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response =
        mode === 'register'
          ? await onRegister({
              name: name.trim(),
              email: email.trim(),
              password,
              remember,
            })
          : await onLogin({
              email: email.trim(),
              password,
              remember,
            });

      onSuccess?.(response, mode);
    } catch (err) {
      setServerError(err.message || 'Gagal memproses autentikasi. Silakan coba lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyProfile = async () => {
    setVerifying(true);
    setServerError('');
    setStatusMessage('');
    try {
      const profile = await onRefreshProfile?.();
      if (profile) {
        setStatusMessage(`Profil akun berhasil disegarkan (${profile.email}).`);
      }
    } catch (err) {
      setServerError(err.message || 'Gagal menyegarkan profil akun.');
    } finally {
      setVerifying(false);
    }
  };

  const handleLogoutClick = () => {
    onLogout?.();
    onClose();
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
        className="modal-panel !w-[min(460px,100%)] !max-h-[calc(100dvh-40px)] !min-h-0"
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-title"
        ref={panelRef}
        tabIndex={-1}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          disabled={submitting}
          aria-label="Tutup dialog akun"
          ref={closeRef}
        >
          <CloseIcon size={18} />
        </button>

        {isAuthenticated && user ? (
          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="logo-mark" aria-hidden="true">
                G
              </span>
              <span className="badge badge-verified">
                <ShieldIcon size={12} /> AKUN AKTIF
              </span>
            </div>

            <h2 className="mt-4 font-heading text-2xl text-hub-text" id="login-title">
              PROFIL AKUN GAMEHUB
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-hub-muted">
              Sesi akun Anda aktif. Anda dapat menambahkan game baru, menyunting katalog, serta
              menggunakan Asisten AI Pengisi Draf.
            </p>

            <dl className="mt-5 space-y-2.5 rounded-2xl border border-hub-line bg-white/[0.03] p-4 text-xs">
              <div className="flex items-center justify-between gap-3">
                <dt className="font-bold uppercase tracking-wider text-hub-muted">Nama</dt>
                <dd className="font-bold text-hub-text">{user.name}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="font-bold uppercase tracking-wider text-hub-muted">Email</dt>
                <dd className="text-hub-text">{user.email}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="font-bold uppercase tracking-wider text-hub-muted">Peran</dt>
                <dd>
                  <span className="badge badge-genre">{user.role}</span>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="font-bold uppercase tracking-wider text-hub-muted">ID Pengguna</dt>
                <dd className="max-w-[200px] truncate font-mono text-[0.7rem] text-hub-soft">
                  {user.id}
                </dd>
              </div>
            </dl>

            {serverError ? (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2.5 rounded-xl border border-hub-error/50 bg-hub-error/10 p-3 text-xs text-red-100"
              >
                <AlertIcon size={16} className="mt-0.5 shrink-0 text-hub-error" />
                <span>{serverError}</span>
              </div>
            ) : null}

            {statusMessage ? (
              <p className="form-success" role="status">
                <CheckIcon size={15} className="mt-0.5 shrink-0" />
                <span>{statusMessage}</span>
              </p>
            ) : null}

            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                className="btn btn-outline btn-block min-h-[44px]"
                onClick={handleVerifyProfile}
                disabled={verifying}
              >
                <RefreshIcon size={15} />
                {verifying ? 'MENYEGARKAN…' : 'SEGARKAN PROFIL'}
              </button>

              <button
                type="button"
                className="btn btn-danger btn-block min-h-[44px]"
                onClick={handleLogoutClick}
              >
                <LogoutIcon size={15} />
                KELUAR DARI AKUN
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="logo-mark" aria-hidden="true">
                G
              </span>
              <span className="badge badge-genre">
                <LockIcon size={11} /> AKUN GAMEHUB
              </span>
            </div>

            <h2 className="mt-4 font-heading text-2xl text-hub-text" id="login-title">
              {mode === 'register' ? 'DAFTAR AKUN BARU' : 'MASUK KE GAMEHUB'}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-hub-muted">
              {mode === 'register'
                ? 'Buat akun baru untuk mengelola koleksi game dan menggunakan Asisten AI Pengisi Draf.'
                : 'Masuk ke akun GAMEHUB Anda untuk menambah, menyunting, dan mengelola katalog game.'}
            </p>

            <div
              className="mt-4 grid grid-cols-2 gap-1.5 rounded-xl border border-hub-line bg-white/[0.03] p-1"
              role="tablist"
              aria-label="Pilih mode autentikasi"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                className={`min-h-[40px] rounded-lg text-xs font-bold uppercase tracking-[0.1em] transition ${
                  mode === 'login'
                    ? 'bg-hub-accent text-white shadow-[0_6px_18px_rgba(225,29,72,0.38)]'
                    : 'text-hub-muted hover:text-hub-text'
                }`}
                onClick={() => switchMode('login')}
              >
                Masuk
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'register'}
                className={`min-h-[40px] rounded-lg text-xs font-bold uppercase tracking-[0.1em] transition ${
                  mode === 'register'
                    ? 'bg-hub-accent text-white shadow-[0_6px_18px_rgba(225,29,72,0.38)]'
                    : 'text-hub-muted hover:text-hub-text'
                }`}
                onClick={() => switchMode('register')}
              >
                Daftar
              </button>
            </div>

            {reason ? (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-hub-accent/40 bg-hub-accent/10 px-3 py-2.5 text-xs leading-relaxed text-hub-soft">
                <LockIcon size={15} className="mt-0.5 shrink-0 text-hub-crimson" />
                <span>{reason}</span>
              </div>
            ) : null}

            {serverError ? (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2.5 rounded-xl border border-hub-error/50 bg-hub-error/10 p-3 text-xs leading-relaxed text-red-100"
              >
                <AlertIcon size={16} className="mt-0.5 shrink-0 text-hub-error" />
                <span>{serverError}</span>
              </div>
            ) : null}

            <form className="mt-5 space-y-4" onSubmit={handleSubmit} noValidate>
              {mode === 'register' ? (
                <div>
                  <label
                    className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-hub-muted"
                    htmlFor="auth-name"
                  >
                    Nama lengkap
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    name="name"
                    className="field-input"
                    placeholder="Nama lengkap Anda"
                    autoComplete="name"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (errors.name) setErrors((current) => ({ ...current, name: '' }));
                      setServerError('');
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'auth-name-error' : undefined}
                  />
                  {errors.name ? (
                    <p className="field-error" id="auth-name-error" role="alert">
                      {errors.name}
                    </p>
                  ) : null}
                </div>
              ) : null}

              <div>
                <label
                  className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-hub-muted"
                  htmlFor="login-email"
                >
                  Email
                </label>
                <input
                  id="login-email"
                  type="email"
                  name="email"
                  className="field-input"
                  placeholder="nama@email.com"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (errors.email) setErrors((current) => ({ ...current, email: '' }));
                    setServerError('');
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'login-email-error' : undefined}
                />
                {errors.email ? (
                  <p className="field-error" id="login-email-error" role="alert">
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-hub-muted"
                  htmlFor="login-password"
                >
                  Kata sandi
                </label>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    className="field-input pr-16"
                    placeholder="Minimal 8 karakter"
                    autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      if (errors.password) setErrors((current) => ({ ...current, password: '' }));
                      setServerError('');
                    }}
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={
                      errors.password ? 'login-password-error' : 'login-password-hint'
                    }
                  />
                  <button
                    type="button"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-[0.68rem] font-bold uppercase text-hub-crimson hover:bg-white/10"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                    aria-pressed={showPassword}
                  >
                    {showPassword ? 'Sembunyi' : 'Lihat'}
                  </button>
                </div>
                {errors.password ? (
                  <p className="field-error" id="login-password-error" role="alert">
                    {errors.password}
                  </p>
                ) : (
                  <p className="mt-1 text-[0.68rem] text-hub-muted" id="login-password-hint">
                    Minimal 8 karakter dengan kombinasi huruf dan angka.
                  </p>
                )}
              </div>

              {mode === 'register' ? (
                <div>
                  <label
                    className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-hub-muted"
                    htmlFor="auth-confirm-password"
                  >
                    Konfirmasi kata sandi
                  </label>
                  <input
                    id="auth-confirm-password"
                    type={showPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    className="field-input"
                    placeholder="Ulangi kata sandi"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(event) => {
                      setConfirmPassword(event.target.value);
                      if (errors.confirmPassword) {
                        setErrors((current) => ({ ...current, confirmPassword: '' }));
                      }
                      setServerError('');
                    }}
                    aria-invalid={Boolean(errors.confirmPassword)}
                    aria-describedby={
                      errors.confirmPassword ? 'auth-confirm-error' : undefined
                    }
                  />
                  {errors.confirmPassword ? (
                    <p className="field-error" id="auth-confirm-error" role="alert">
                      {errors.confirmPassword}
                    </p>
                  ) : null}
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <label className="flex cursor-pointer items-center gap-2 text-hub-muted" htmlFor="login-remember">
                  <input
                    id="login-remember"
                    type="checkbox"
                    checked={remember}
                    onChange={(event) => setRemember(event.target.checked)}
                    className="h-4 w-4 accent-[#e11d48]"
                  />
                  Simpan sesi di browser ini
                </label>
              </div>

              <button className="btn btn-block min-h-[44px]" type="submit" disabled={submitting}>
                <UserIcon size={16} />
                {submitting
                  ? mode === 'register'
                    ? 'MENDAFTARKAN…'
                    : 'MEMVERIFIKASI…'
                  : mode === 'register'
                    ? 'DAFTAR & MASUK'
                    : 'MASUK'}
              </button>
            </form>

            <p className="mt-4 text-center text-xs text-hub-muted">
              {mode === 'register' ? 'Sudah punya akun?' : 'Belum punya akun?'}{' '}
              <button
                type="button"
                className="font-semibold text-hub-crimson hover:text-white"
                onClick={() => switchMode(mode === 'register' ? 'login' : 'register')}
              >
                {mode === 'register' ? 'Masuk di sini' : 'Daftar sekarang'}
              </button>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
