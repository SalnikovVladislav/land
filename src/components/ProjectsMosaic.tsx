const projects = [
  {
    title: 'Двор с вечерним светом и перголой',
    text: 'Фокус на уют: мягкое освещение, древесные акценты, приватная зона отдыха.',
    image: '/images/projects/project-1.jpg',
  },
  {
    title: 'Практичный участок с газоном и поливом',
    text: 'Баланс эстетики и удобства обслуживания в повседневной эксплуатации.',
    image: '/images/projects/project-2.jpg',
  },
  {
    title: 'Мангальная зона и навес под ключ',
    text: 'Сценарий для семьи и гостей: функциональная зона готовки и отдыха.',
    image: '/images/projects/project-3.jpg',
  },
];

function ProjectsMosaic() {
  return (
    <section id="projects" className="mt-14 scroll-mt-28 md:mt-20">
      <h2 className="section-title text-4xl md:text-5xl">Примеры направлений, с которыми стартуем</h2>
      <div className="mt-7 grid gap-5 lg:grid-cols-3">
        {projects.map((project, index) => (
          <article key={project.title} className="section-card overflow-hidden p-3 md:p-4">
            <figure className={`photo-chaos h-52 ${index % 2 === 0 ? 'rotate-[-1deg]' : 'rotate-[1deg]'}`}>
              <img src={project.image} alt={project.title} loading="lazy" className="h-full w-full object-cover" />
            </figure>
            <div className="p-3">
              <h3 className="font-display text-3xl text-brand-text">{project.title}</h3>
              <p className="mt-2 text-brand-muted">{project.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ProjectsMosaic;

