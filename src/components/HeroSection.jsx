import GameImage from './GameImage';
import { ArrowRightIcon, GamepadIcon, PlusIcon, StarIcon } from './Icon';
import { GENRES } from '../data/games';

export default function HeroSection({ games = [], onOpenGame, onOpenManage }) {
  const heroGame = games.find((g) => g.id === 'elden-ring') ?? games[0] ?? null;
  const sideGame = games.find((g) => g.id === 'cyberpunk-2077') ?? games[1] ?? heroGame;

  const totalGames = games.length;
  const averageRating =
    totalGames > 0
      ? (games.reduce((sum, item) => sum + Number(item.rating || 0), 0) / totalGames).toFixed(1)
      : '0.0';

  return (
    <section
      className="relative overflow-hidden pt-14 pb-16 sm:pt-20 lg:pt-24 lg:pb-24"
      id="home"
      aria-labelledby="hero-title"
    >
      {/* Ambient Dark Purple cinematic lighting */}
      <div
        className="hero-blob left-[-10%] top-[-12%] h-[460px] w-[460px]"
        style={{ background: 'rgba(124, 58, 237, 0.42)' }}
        data-parallax="0.16"
        aria-hidden="true"
      />
      <div
        className="hero-blob right-[-8%] top-[22%] h-[380px] w-[380px]"
        style={{ background: 'rgba(167, 139, 250, 0.24)', animationDelay: '1.4s' }}
        data-parallax="-0.1"
        aria-hidden="true"
      />

      <div className="hub-container grid items-center gap-12 lg:grid-cols-[1.12fr_0.88fr]">
        <div className="max-w-2xl" style={{ animation: 'fade-up 0.65s var(--ease-cinematic) both' }}>
          <span className="badge badge-genre border-hub-accent/50 bg-hub-accent/15 text-hub-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-hub-purple shadow-[0_0_8px_#a78bfa]" aria-hidden="true" />
            DARK IMMERSIVE PC CATALOG · FULLSTACK NESTJS
          </span>

          <h1
            className="mt-5 text-[2.25rem] font-black leading-[1.06] tracking-wide text-hub-text sm:text-5xl lg:text-[3.45rem]"
            id="hero-title"
          >
            TEMUKAN
            <br />
            <span className="text-gradient">GAME FAVORITMU</span>
            <br />
            BERIKUTNYA
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-hub-muted sm:text-base">
            GAMEHUB adalah katalog game PC modern berbasis React dan REST API NestJS. Jelajahi
            koleksi terkurasi, bandingkan spesifikasi minimum hingga rekomendasi, simpan favorit,
            dan kelola data game secara langsung.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a className="btn min-h-[46px]" href="#games">
              <GamepadIcon size={17} />
              JELAJAHI KATALOG
              <ArrowRightIcon size={15} />
            </a>
            <button
              type="button"
              className="btn btn-outline min-h-[46px]"
              onClick={onOpenManage}
            >
              <PlusIcon size={16} />
              KELOLA GAME
            </button>
          </div>

          <dl className="mt-9 grid max-w-md grid-cols-3 gap-3">
            <div className="rounded-2xl border border-hub-line bg-hub-card/75 px-4 py-3 backdrop-blur-sm">
              <dt className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-hub-muted">
                Judul PC
              </dt>
              <dd className="mt-1 font-heading text-2xl font-bold text-hub-text">{totalGames}</dd>
            </div>
            <div className="rounded-2xl border border-hub-line bg-hub-card/75 px-4 py-3 backdrop-blur-sm">
              <dt className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-hub-muted">
                Genre
              </dt>
              <dd className="mt-1 font-heading text-2xl font-bold text-hub-soft">{GENRES.length}</dd>
            </div>
            <div className="rounded-2xl border border-hub-line bg-hub-card/75 px-4 py-3 backdrop-blur-sm">
              <dt className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-hub-muted">
                Rata Rating
              </dt>
              <dd className="mt-1 flex items-center gap-1 font-heading text-2xl font-bold text-amber-300">
                <StarIcon size={16} filled />
                {averageRating}
              </dd>
            </div>
          </dl>
        </div>

        {/* Layered cinematic game showcase */}
        <div
          className="relative mx-auto flex w-full max-w-[440px] items-center justify-center py-6"
          style={{ animation: 'fade-up 0.8s var(--ease-cinematic) 0.1s both' }}
        >
          <div
            className="pointer-events-none absolute inset-6 rounded-full bg-hub-accent/25 blur-3xl"
            aria-hidden="true"
          />

          {heroGame ? (
            <button
              type="button"
              onClick={() => onOpenGame?.(heroGame.id)}
              className="hero-cover group relative w-[min(300px,74vw)] overflow-hidden rounded-3xl border border-hub-accent/45 bg-hub-card text-left shadow-[0_28px_70px_rgba(3,1,8,0.8),0_0_40px_rgba(124,58,237,0.28)] transition duration-500 hover:border-hub-purple"
              aria-label={`Buka detail ${heroGame.title}`}
            >
              <div className="aspect-[2/3] w-full overflow-hidden">
                <GameImage
                  src={heroGame.cover}
                  alt={`Cover unggulan ${heroGame.title} (artwork lokal GAMEHUB)`}
                  variant="cover"
                  loading="eager"
                  fetchPriority="high"
                  width="300"
                  height="450"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#09070f] via-[#09070f]/80 to-transparent p-5">
                <span className="badge badge-genre">{heroGame.genreLabel}</span>
                <p className="hero-cover-text mt-2 font-heading text-lg text-hub-text">
                  {heroGame.title}
                </p>
                <p className="mt-1 text-xs text-hub-muted">{heroGame.developer}</p>
              </div>
            </button>
          ) : null}

          {sideGame ? (
            <div className="float-card float-card-1 glass absolute left-0 top-6 hidden max-w-[185px] rounded-2xl border-hub-accent/35 p-3 shadow-xl sm:block">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-hub-purple">
                Sorotan Katalog
              </p>
              <p className="mt-1 truncate text-xs font-bold text-hub-text">{sideGame.title}</p>
              <p className="mt-0.5 text-[0.7rem] text-hub-muted">
                {sideGame.sizeLabel} · ★ {Number(sideGame.rating || 0).toFixed(1)}
              </p>
            </div>
          ) : null}

          <div className="float-card float-card-2 glass absolute bottom-4 right-0 hidden max-w-[195px] rounded-2xl border-hub-accent/35 p-3 shadow-xl sm:block">
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-hub-soft">
              Arsitektur Fullstack
            </p>
            <p className="mt-1 text-xs font-bold text-hub-text">React + NestJS MVC</p>
            <p className="mt-0.5 text-[0.7rem] text-hub-muted">REST API CRUD &amp; Validasi DTO</p>
          </div>
        </div>
      </div>
    </section>
  );
}
