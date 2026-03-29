const services = [
  {
    title: 'Очистка участка и подготовка территории',
    image: '/images/services/cleaning.svg',
    alt: 'Очистка участка: техника и подготовка территории',
  },
  {
    title: 'Укладка рулонного и посевного газона',
    image: '/images/services/lawn.svg',
    alt: 'Укладка газона на участке',
  },
  {
    title: 'Проектирование и монтаж автополива',
    image: '/images/services/irrigation.svg',
    alt: 'Система автополива для сада',
  },
  {
    title: 'Ландшафтное освещение',
    image: '/images/services/lighting.svg',
    alt: 'Ландшафтное освещение дорожек и растений',
  },
  {
    title: 'Ландшафтное проектирование и дизайн',
    image: '/images/services/design.svg',
    alt: 'Проектирование ландшафта и план участка',
  },
  {
    title: 'Укладка ландшафтной плитки',
    image: '/images/services/paving.svg',
    alt: 'Мощение плиткой на участке',
  },
  {
    title: 'Обустройство мангальной зоны',
    image: '/images/services/bbq.svg',
    alt: 'Зона отдыха с мангалом',
  },
  {
    title: 'Навесы под ключ',
    image: '/images/services/canopy.svg',
    alt: 'Навес во дворе под ключ',
  },
  {
    title: 'Каркасные бассейны под ключ',
    image: '/images/services/pool.svg',
    alt: 'Каркасный бассейн на участке',
  },
  {
    title: 'Изготовление и монтаж пергол',
    image: '/images/services/pergola.svg',
    alt: 'Деревянная пергола в саду',
  },
];

function Services() {
  return (
    <section id="services" className="mt-12 scroll-mt-28 md:mt-16">
      <div className="mb-6 flex items-end justify-between gap-4">
        <h2 className="section-title text-3xl md:text-4xl">Направления, с которыми работаем</h2>
        <a href="#cta" className="text-sm font-semibold text-brand-accentSoft hover:text-brand-accent">
          Обсудить проект
        </a>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <article
            key={service.title}
            className="section-card group min-h-28 p-5 hover:-translate-y-0.5"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <img
              src={service.image}
              alt={service.alt}
              loading="lazy"
              className="mb-4 h-36 w-full rounded-xl border border-brand-line/70 object-cover"
            />
            <p className="mb-2 font-display text-3xl leading-none text-brand-accent/70">{String(index + 1).padStart(2, '0')}</p>
            <p className="text-base leading-relaxed text-brand-text">{service.title}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Services;

