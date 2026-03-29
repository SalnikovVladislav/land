const heroPhotos = [
  {
    src: '/images/hero/main-1.jpg',
    alt: 'Современный ландшафтный проект с дорожками и зеленью',
    className: 'col-span-7 row-span-2 rotate-[-2deg]',
  },
  {
    src: '/images/hero/main-2.jpg',
    alt: 'Зона отдыха во дворе с мягким светом',
    className: 'col-span-5 row-span-1 rotate-[2deg]',
  },
  {
    src: '/images/hero/main-3.jpg',
    alt: 'Аккуратный двор с перголой и зелеными акцентами',
    className: 'col-span-5 row-span-1 rotate-[-1deg]',
  },
];

function HeroCollage() {
  return (
    <section id="hero" className="scroll-mt-28">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="section-card grain-overlay p-7 md:p-10 lg:col-span-5">
          <p className="inline-flex rounded-full border border-brand-accent/45 bg-brand-accent/10 px-4 py-1 text-sm font-medium text-brand-accent">
            Двор, участок и ландшафт под ключ
          </p>
          <h1 className="section-title mt-5 text-4xl md:text-6xl">
            Светлый и живой участок, в котором продумано все до мелочей
          </h1>
          <p className="section-subtitle">
            Берем на себя проектирование, работы и комплектацию: от газона и автополива до
            освещения, навесов, пергол и зоны отдыха.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#cta"
              className="rounded-xl bg-brand-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-accentSoft"
            >
              Оставить заявку
            </a>
            <a
              href="#gallery"
              className="rounded-xl border border-brand-line bg-brand-surface px-5 py-3 text-sm font-semibold text-brand-text transition hover:border-brand-accent/50"
            >
              Смотреть стили
            </a>
          </div>
        </div>

        <div className="grid grid-cols-12 grid-rows-2 gap-4 lg:col-span-7">
          {heroPhotos.map((photo, index) => (
            <figure key={photo.src} className={`photo-chaos ${photo.className} animate-rise`} style={{ animationDelay: `${index * 120}ms` }}>
              <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover" loading="eager" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroCollage;

