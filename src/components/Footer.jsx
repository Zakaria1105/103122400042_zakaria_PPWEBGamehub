import { GENRES } from '../data/games';

const QUICK_LINKS = [
  { href: '#home', label: 'Beranda' },
  { href: '#games', label: 'Katalog Game' },
  { href: '#categories', label: 'Kategori' },
  { href: '#new-releases', label: 'Rilis Baru' },
  { href: '#gallery', label: 'Galeri' },
];

const HELP_LINKS = [
  { href: '#about', label: 'Tentang GAMEHUB' },
  { href: '#download', label: 'Pusat aset gambar lokal' },
  { href: '#newsletter', label: 'Newsletter demo' },
];

export default function Footer({ onSelectGenre }) {
  return (
    <footer className="border-t border-hub-line bg-[#050407]">
      <div className="hub-container grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1fr]">
        <div>
          <a className="logo inline-flex items-center gap-2.5" href="#home" aria-label="GAMEHUB beranda">
            <span className="logo-mark" aria-hidden="true">
              G
            </span>
            <span className="font-heading text-lg tracking-[0.14em] text-hub-text">
              GAME<span className="text-gradient">HUB</span>
            </span>
          </a>
          <p className="mt-4 max-w-xs text-xs leading-relaxed text-hub-muted">
            Katalog game PC fullstack dengan React, Tailwind CSS, dan backend NestJS + Prisma ORM
            (PostgreSQL) bertema Obsidian Black &amp; Crimson Liquid Glass.
          </p>
          <p className="editorial-note mt-3 block max-w-[290px]">
            Proyek tugas PPWEB Bab 10. Data backend tersimpan permanen di PostgreSQL melalui Prisma
            ORM; fitur login &amp; newsletter bersifat demo lokal.
          </p>
        </div>

        <nav aria-label="Tautan cepat">
          <h3 className="footer-title">Navigasi</h3>
          <ul className="mt-3 space-y-2">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <a className="footer-link inline-block" href={link.href} data-jq-scroll>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Genre populer">
          <h3 className="footer-title">Genre Populer</h3>
          <ul className="mt-3 space-y-2">
            {GENRES.slice(0, 5).map((g) => (
              <li key={g.id}>
                <button
                  type="button"
                  className="footer-link text-left"
                  onClick={() => onSelectGenre(g.id)}
                >
                  {g.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Informasi">
          <h3 className="footer-title">Informasi</h3>
          <ul className="mt-3 space-y-2">
            {HELP_LINKS.map((link) => (
              <li key={link.href}>
                <a className="footer-link inline-block" href={link.href} data-jq-scroll>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-hub-line py-5">
        <div className="hub-container flex flex-wrap items-center justify-between gap-2 text-xs text-hub-muted">
          <p>© {new Date().getFullYear()} GAMEHUB · Fullstack React + NestJS + Prisma PostgreSQL.</p>
          <p>Artwork game lokal · Hak cipta milik masing-masing publisher.</p>
        </div>
      </div>
    </footer>
  );
}
