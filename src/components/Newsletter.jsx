import { useState } from 'react';
import { CheckIcon } from './Icon';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

export default function Newsletter({ notify }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const value = email.trim();

    if (!value) {
      setError('Email wajib diisi.');
      setSuccess(false);
      return;
    }
    if (!EMAIL_PATTERN.test(value)) {
      setError('Format email belum valid. Contoh: nama@email.com');
      setSuccess(false);
      return;
    }

    setError('');
    setSuccess(true);
    setEmail('');
    notify?.(
      'Simulasi newsletter demo: validasi berhasil, tetapi email tidak dikirim dan tidak disimpan di server.',
      'success',
    );
  };

  return (
    <section className="pb-20" id="newsletter" aria-labelledby="newsletter-title" data-reveal>
      <div className="hub-container">
        <div className="newsletter-box liquid-glass relative overflow-hidden rounded-3xl border border-hub-accent/35 px-6 py-9 sm:px-10">
          <div
            className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-hub-accent/25 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-hub-crimson/15 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <p className="eyebrow">Newsletter demo</p>
              <h2 className="mt-2 font-heading text-2xl text-hub-text sm:text-3xl" id="newsletter-title">
                IKUTI UPDATE RILIS GAMEHUB
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-hub-muted sm:text-sm">
                Simulasi formulir berlangganan rilis baru. Fitur ini masih berupa demo lokal tanpa
                layanan pengiriman email eksternal.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="flex-1">
                  <label className="sr-only" htmlFor="newsletter-email">
                    Alamat email
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (error) setError('');
                    }}
                    placeholder="nama@email.com"
                    className="field-input min-h-[46px]"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'newsletter-error' : undefined}
                  />
                </div>
                <button type="submit" className="btn min-h-[46px] shrink-0">
                  BERLANGGANAN
                </button>
              </div>

              {error ? (
                <p id="newsletter-error" className="field-error" role="alert">
                  {error}
                </p>
              ) : null}

              {success ? (
                <p className="form-success" role="status">
                  <CheckIcon size={16} className="mt-0.5 shrink-0" />
                  <span>
                    Validasi berhasil (mode demo). Email tidak dikirim ke layanan pihak ketiga.
                  </span>
                </p>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
