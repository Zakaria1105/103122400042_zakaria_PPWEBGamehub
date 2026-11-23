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
    text: 'Dirancang dengan standar UI/UX Pro Max: kontras Dark Purple nyaman, navigasi keyboard, dan dukungan reduced-motion.',
  },
];

export default function AboutSection() {
  return (
    <section className="py-16 sm:py-20" id="about" aria-labelledby="about-title" data-reveal>
      <div className="hub-container">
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
              className="group rounded-2xl border border-hub-line bg-hub-card/75 p-5 transition duration-300 hover:-translate-y-1 hover:border-hub-accent/60 hover:bg-hub-elevated/80 hover:shadow-[0_14px_34px_rgba(124,58,237,0.18)]"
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
