const projects = [
  {
    title: 'Современный двор с подсветкой и перголой',
    details: 'Проект с вечерним сценарием освещения, зоной отдыха и плиточным мощением.',
    type: 'Освещение + Пергола',
    image: '/images/projects/modern-yard.svg',
    alt: 'Пример современного двора с подсветкой и перголой',
  },
  {
    title: 'Участок с автополивом и газоном',
    details: 'Функциональное зонирование, зеленый ковер и минимальное обслуживание.',
    type: 'Газон + Автополив',
    image: '/images/projects/lawn-irrigation.svg',
    alt: 'Пример участка с газоном и автополивом',
  },
  {
    title: 'Мангальная зона и навес под ключ',
    details: 'Комплекс для семейного отдыха: навес, покрытие, освещение и инженерные узлы.',
    type: 'Мангальная зона',
    image: '/images/projects/bbq-canopy.svg',
    alt: 'Пример проекта мангальной зоны с навесом',
  },
];

function Projects() {
  return (
    <section id="projects" className="mt-12 scroll-mt-28 md:mt-16">
      <h2 className="section-title text-3xl md:text-4xl">Примеры стилистики проектов</h2>
      <p className="section-subtitle">
        На старте используем референсы и визуализации. После первых реализованных объектов блок
        будет заменен на ваши реальные кейсы с фото до/после.
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {projects.map((project) => (
          <article key={project.title} className="section-card overflow-hidden">
            <div className="relative h-52">
              <img
                src={project.image}
                alt={project.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 animate-shimmer bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.18),transparent_35%)]" />
              <span className="absolute left-4 top-4 rounded-full border border-brand-accent/50 bg-brand-bg/60 px-3 py-1 text-xs font-medium text-brand-accentSoft">
                {project.type}
              </span>
            </div>
            <div className="p-5">
              <h3 className="font-display text-2xl font-semibold text-brand-text">{project.title}</h3>
              <p className="mt-2 text-brand-muted">{project.details}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;

