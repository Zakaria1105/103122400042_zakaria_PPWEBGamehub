import { useEffect, useRef, useState } from 'react';
import GameSearch from './GameSearch';
import { HeartIcon, LogoutIcon, PlusIcon, UserIcon } from './Icon';

const NAV_LINKS = [
  { href: '#home', label: 'Unggulan', section: 'home' },
  { href: '#highlights', label: 'Sorotan', section: 'highlights' },
  { href: '#categories', label: 'Genre', section: 'categories' },
  { href: '#games', label: 'Katalog', section: 'games' },
  { href: '#gallery', label: 'Galeri', section: 'gallery' },
];

export default function Navbar({
  query,
  onQueryChange,
  onSearchSubmit,
  favoritesCount,
  onOpenFavorites,
  onOpenManage,
  onOpenLogin,
  onLogout,
  user = null,
  isAuthenticated = false,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const hamburgerRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key !== 'Escape' || !menuOpen) return;
      setMenuOpen(false);
      window.requestAnimationFrame(() => hamburgerRef.current?.focus());
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1280px)');
    const onChange = (event) => {
      if (event.matches) setMenuOpen(false);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const sections = ['home', 'highlights', 'categories', 'games', 'gallery'];
    let frame = null;

    const updateActiveSection = () => {
      frame = null;
      const marker = window.scrollY + window.innerHeight * 0.3;
      let current = 'home';

      sections.forEach((id) => {
        const element = document.getElementById(id);
        if (!element) return;
        const top = element.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = id;
      });

      setActiveSection(current);
    };

    const onScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(updateActiveSection);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateActiveSection();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  const handleNavigate = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav
        className="hub-container flex min-h-16 items-center gap-3 xl:min-h-[68px]"
        aria-label="Navigasi utama"
      >
        <a
          className="logo flex shrink-0 items-center gap-2.5"
          href="#home"
          aria-label="GAMEHUB beranda"
        >
          <span className="logo-mark" aria-hidden="true">
            G
          </span>
          <span className="font-heading text-lg tracking-[0.14em] text-hub-text lg:text-xl">
            GAME<span className="text-gradient">HUB</span>
          </span>
        </a>

        <button
          type="button"
          className="hamburger ml-auto xl:hidden"
          ref={hamburgerRef}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <div id="primary-navigation" className={`nav-panel${menuOpen ? ' is-open' : ''}`}>
          <ul className="nav-links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  className="nav-link"
                  href={link.href}
                  aria-current={activeSection === link.section ? 'location' : undefined}
                  onClick={handleNavigate}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex w-full flex-col gap-2.5 sm:flex-row sm:items-center xl:w-auto xl:shrink-0">
            <div className="w-full sm:flex-1 xl:w-[230px] xl:flex-none 2xl:w-[270px]">
              <GameSearch
                id="navbar-search"
                value={query}
                onChange={onQueryChange}
                onSubmit={() => {
                  setMenuOpen(false);
                  onSearchSubmit?.();
                }}
                placeholder="Cari game, developer, genre…"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 xl:flex-nowrap xl:shrink-0">
              <button
                type="button"
                className="btn btn-outline btn-sm min-h-[42px]"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenManage?.();
                }}
              >
                <PlusIcon size={14} />
                <span>KELOLA</span>
              </button>

              <button
                type="button"
                className="btn btn-outline btn-sm nav-favorites min-h-[42px]"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenFavorites();
                }}
                aria-label={`Buka favorit (${favoritesCount} game)`}
              >
                <HeartIcon size={15} filled={favoritesCount > 0} />
                <span>FAVORIT</span>
                <span className="nav-favorites-count" aria-hidden="true">
                  {favoritesCount}
                </span>
              </button>

              <button
                type="button"
                className={`btn btn-sm min-h-[42px] ${isAuthenticated ? 'btn-outline' : ''}`}
                onClick={() => {
                  setMenuOpen(false);
                  onOpenLogin();
                }}
                aria-label={
                  isAuthenticated && user
                    ? `Akun aktif: ${user.name}. Klik untuk profil atau keluar`
                    : 'Masuk atau daftar akun GAMEHUB'
                }
              >
                {isAuthenticated ? (
                  <span
                    className="h-2 w-2 shrink-0 rounded-full bg-hub-success shadow-[0_0_8px_#4ade80]"
                    aria-hidden="true"
                  />
                ) : null}
                <UserIcon size={15} />
                <span className="max-w-[90px] truncate">
                  {isAuthenticated && user ? user.name.split(' ')[0] : 'MASUK'}
                </span>
              </button>

              {isAuthenticated && onLogout ? (
                <button
                  type="button"
                  className="btn btn-outline btn-sm min-h-[42px] xl:px-2.5"
                  onClick={() => {
                    setMenuOpen(false);
                    onLogout();
                  }}
                  title="Keluar dari akun"
                  aria-label="Keluar dari akun"
                >
                  <LogoutIcon size={15} />
                  <span className="xl:sr-only">KELUAR</span>
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
