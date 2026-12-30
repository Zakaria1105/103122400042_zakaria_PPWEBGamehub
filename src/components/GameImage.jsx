import { useEffect, useState } from 'react';

const FALLBACKS = {
  cover: '/images/fallback/fallback-cover.svg',
  wide: '/images/fallback/fallback-wide.svg',
};

const DANGEROUS_SCHEME_REGEX = /^\s*(?:javascript|vbscript|data):/i;

function resolveSrc(rawSrc, fallback) {
  if (typeof rawSrc !== 'string') return fallback;
  const trimmed = rawSrc.trim();
  if (!trimmed || DANGEROUS_SCHEME_REGEX.test(trimmed)) return fallback;
  if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith('/')) return trimmed;
  return `/${trimmed.replace(/^\.?\//, '')}`;
}

/**
 * Gambar lokal GAMEHUB dengan fallback SVG lokal otomatis (tanpa broken image
 * atau kotak kosong, termasuk untuk game baru hasil input form maupun AI Draft).
 */
export default function GameImage({
  src,
  alt,
  variant = 'wide',
  className = '',
  loading = 'lazy',
  fetchPriority,
  ...rest
}) {
  const fallback = FALLBACKS[variant] ?? FALLBACKS.wide;
  const resolved = resolveSrc(src, fallback);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [resolved]);

  const activeSrc = failed ? fallback : resolved;

  return (
    <img
      src={activeSrc}
      alt={failed ? `${alt} (gambar pengganti)` : alt}
      className={className}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      onError={() => {
        if (activeSrc !== fallback) {
          setFailed(true);
        }
      }}
      {...rest}
    />
  );
}
