import { GENRES } from '../data/games';
import { GamepadIcon, PlusIcon, ShieldIcon, SparkleIcon, UserIcon } from './Icon';

const QUICK_LINKS = [
  { href: '#home', label: 'Unggulan & Rekomendasi' },
  { href: '#highlights', label: 'Rilis Baru & Populer' },
  { href: '#categories', label: 'Kategori Genre' },
  { href: '#games', label: 'Katalog Utama' },
  { href: '#gallery', label: 'Galeri Gameplay' },
];

export default function Footer({ onSelectGenre, onOpenManage, onOpenLogin }) {
  return (
    <footer className="border-t border-hub-line bg-[#050407]">
      <div className="hub-container grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.95fr_1.1fr_1.35fr]">
        {/* 1. Branding GAMEHUB */}
        <div>
          <a
            className="logo inline-flex items-center gap-2.5"
            href="#home"
            aria-label="GAMEHUB beranda"
          >
            <span className="logo-mark" aria-hidden="true">
              G
            </span>
            <span className="font-heading text-lg tracking-[0.14em] text-hub-text">
              GAME<span className="text-gradient">HUB</span>
            </span>
          </a>
          <p className="mt-3 max-w-xs text-xs leading-relaxed text-hub-muted">
            Storefront katalog game PC modern untuk menjelajahi rilis pilihan, membandingkan
            spesifikasi sistem, menyimpan daftar favorit, dan mengelola koleksi secara terpusat.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {onOpenManage ? (
              <button
                type="button"
                className="btn btn-outline btn-sm !px-3 !py-1.5 text-[0.66rem] min-h-[36px]"
                onClick={onOpenManage}
              >
                <PlusIcon size={12} />
                KELOLA KATALOG
              </button>
            ) : null}
            {onOpenLogin ? (
              <button
                type="button"
                className="btn btn-ghost btn-sm !px-3 !py-1.5 text-[0.66rem] min-h-[36px]"
                onClick={onOpenLogin}
              >
                <UserIcon size={12} />
                AKUN SAYA
              </button>
            ) : null}
          </div>
        </div>

        {/* 2. Navigasi Storefront */}
        <nav aria-label="Navigasi storefront">
          <h3 className="footer-title">Navigasi</h3>
          <ul className="mt-3 space-y-2">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <a className="footer-link inline-block" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* 3. Pintasan Kategori Genre */}
        <nav aria-label="Kategori populer">
          <h3 className="footer-title">Kategori Populer</h3>
          <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5">
            {GENRES.slice(0, 8).map((g) => (
              <li key={g.id}>
                <button
                  type="button"
                  className="footer-link text-left"
                  onClick={() => onSelectGenre?.(g.id)}
                >
                  {g.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* 4. Informasi Platform */}
        <div>
          <h3 className="footer-title">Informasi Platform</h3>
          <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-hub-muted">
            <li className="flex items-start gap-2">
              <GamepadIcon size={14} className="mt-0.5 shrink-0 text-hub-crimson" />
              <span>
                <strong className="text-hub-text">Kurasi &amp; Spesifikasi PC:</strong> Informasi
                minimum hingga rekomendasi lengkap dengan galeri resolusi tinggi.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <SparkleIcon size={14} className="mt-0.5 shrink-0 text-hub-crimson" />
              <span>
                <strong className="text-hub-text">Asisten AI Pengisi Draf:</strong> Membantu
                menyiapkan draf deskripsi game baru sebelum ditinjau dan disimpan.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <ShieldIcon size={14} className="mt-0.5 shrink-0 text-hub-crimson" />
              <span>
                <strong className="text-hub-text">Akses Akun Terlindungi:</strong> Manajemen
                katalog hanya tersedia bagi pengguna terautentikasi.
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-hub-line py-4">
        <div className="hub-container flex flex-wrap items-center justify-between gap-2 text-xs text-hub-muted">
          <p>© 2026 GAMEHUB. Seluruh hak cipta dilindungi.</p>
          <p>Seluruh merek dagang dan artwork game merupakan milik masing-masing publisher.</p>
        </div>
      </div>
    </footer>
  );
}
