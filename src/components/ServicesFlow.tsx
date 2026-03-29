const services = [
  {
    title: 'Очистка участка',
    text: 'Вывоз мусора, снятие старых покрытий, подготовка территории под благоустройство.',
    image: '/images/services/cleanup.jpg',
  },
  {
    title: 'Газон и зелень',
    text: 'Рулонный или посевной газон, посадки и базовый уход на старте.',
    image: '/images/services/lawn.jpg',
  },
  {
    title: 'Автополив',
    text: 'Грамотная схема полива, монтаж системы и запуск по зонам участка.',
    image: '/images/services/irrigation.jpg',
  },
  {
    title: 'Освещение',
    text: 'Сценарии света для дорожек, зон отдыха и акцентов в вечернее время.',
    image: '/images/services/lighting.jpg',
  },
  {
    title: 'Дизайн и проект',
    text: 'Планируем участок по функциям и эстетике, подбираем материалы и растения.',
    image: '/images/services/design.jpg',
  },
  {
    title: 'Плитка, навесы, перголы, бассейны',
    text: 'Реализуем ключевые элементы двора и садовой инфраструктуры под ваш сценарий жизни.',
    image: '/images/services/pergola.jpg',
  },
];

function ServicesFlow() {
  return (
    <section id="services" className="mt-14 scroll-mt-28 md:mt-20">
      <div className="mb-8 flex items-end justify-between gap-4">
        <h2 className="section-title text-4xl md:text-5xl">Блоки работ и услуг</h2>
        <a href="#cta" className="text-sm font-semibold text-brand-accent hover:text-brand-accentSoft">
          Обсудить проект
        </a>
      </div>

      <div className="space-y-6">
        {services.map((service, index) => {
          const reverse = index % 2 === 1;
          return (
            <article
              key={service.title}
              className={`section-card grid items-center gap-5 p-4 md:p-6 ${reverse ? 'md:grid-cols-[1fr_1.1fr]' : 'md:grid-cols-[1.1fr_1fr]'}`}
            >
              <div className={reverse ? 'md:order-2' : ''}>
                <p className="mb-2 text-xs uppercase tracking-[0.24em] text-brand-moss">0{index + 1}</p>
                <h3 className="font-display text-3xl text-brand-text md:text-4xl">{service.title}</h3>
                <p className="mt-3 text-brand-muted">{service.text}</p>
              </div>
              <figure className={`photo-chaos h-48 ${reverse ? 'md:order-1 rotate-[-1deg]' : 'rotate-[1deg]'} md:h-56`}>
                <img src={service.image} alt={service.title} loading="lazy" className="h-full w-full object-cover" />
              </figure>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default ServicesFlow;

