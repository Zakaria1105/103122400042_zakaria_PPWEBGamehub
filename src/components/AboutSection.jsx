import { BoltIcon, LayersIcon, ServerIcon, ShieldIcon } from './Icon';

const FEATURES = [
  {
    Icon: BoltIcon,
    title: 'INFO & SPEK RINGKAS',
    text: 'Spesifikasi minimum & rekomendasi, ukuran instalasi, dan rating editorial tersaji rapi dalam satu panel detail.',
  },
  {
    Icon: LayersIcon,
    title: 'KATALOG TERKURASI',
    text: '16 judul PC populer dengan cover, banner, capsule, dan empat screenshot lokal beresolusi tinggi.',
  },
  {
    Icon: ServerIcon,
    title: 'NESTJS REST API',
    text: 'Ditenagai backend NestJS berarsitektur MVC (Module, Controller, Service, DTO & ValidationPipe) dengan operasi CRUD penuh.',
  },
  {
    Icon: ShieldIcon,
    title: 'AKSESIBEL & RESPONSIF',
    text: 'Dirancang dengan standar UI/UX Pro Max: kontras Obsidian Crimson nyaman, navigasi keyboard, dan dukungan reduced-motion.',
  },
];

export default function AboutSection() {
  return (
    <section className="relative overflow-x-clip py-16 sm:py-20" id="about" aria-labelledby="about-title" data-reveal>
      <div
        className="ambient-orb left-[-5%] top-[20%] h-[280px] w-[280px]"
        style={{ background: 'rgba(225, 29, 72, 0.14)' }}
        aria-hidden="true"
      />
      <div className="hub-container relative z-[1]">
        <header className="mb-9 text-center">
          <p className="eyebrow">Tentang GAMEHUB</p>
          <h2 className="section-title section-title-center" id="about-title">
            KENAPA GAMEHUB?
          </h2>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ Icon, title, text }) => (
            <article
              key={title}
              className="liquid-glass group rounded-2xl p-5 transition duration-300 hover:border-hub-accent/55 hover:shadow-[inset_0_1px_0_rgba(255,205,214,0.24),0_20px_50px_rgba(0,0,0,0.72),0_0_28px_rgba(225,29,72,0.2)]"
            >
              <span
                className="inline-grid h-12 w-12 place-items-center rounded-xl border border-hub-accent/40 bg-hub-accent/15 text-hub-soft transition group-hover:bg-hub-accent group-hover:text-white"
                aria-hidden="true"
              >
                <Icon size={22} />
              </span>
              <h3 className="mt-4 text-sm font-bold tracking-wider text-hub-text">{title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-hub-muted">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
