import { useState } from 'react';
import { homeProjects } from '../content';

export default function ProjectsShowcase() {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);

  return (
    <section className="section-shell bg-gradient-to-br from-white to-brand-blueSoft/10 border-2 border-brand-line" id="projects">
      <div className="section-heading-row">
        <div>
          <h2 className="section-title">Примеры благоустройства участков и дворов</h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-brand-muted md:text-lg">
            Реальные форматы работ: от идеи и визуала до готового результата на объекте. Каждый кейс показывает, как мы решаем задачу и что клиент получает на выходе.
          </p>
        </div>
      </div>

      {/* Активный кейс — крупная карточка */}
      <article className="mt-6 overflow-hidden bg-white/95 shadow-card border-2 border-brand-line sm:mt-8">
        <div className="grid gap-0 lg:grid-cols-[1.2fr_1fr]">
          <div className="relative min-h-80 lg:min-h-full">
            <img 
              src={homeProjects[activeProjectIndex].image} 
              alt={homeProjects[activeProjectIndex].alt} 
              className="project-img absolute inset-0 h-full w-full object-cover" 
            />
            <div className="absolute left-4 top-4 inline-flex bg-white/95 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-blueDark shadow-soft backdrop-blur-sm">
              Кейс {String(activeProjectIndex + 1).padStart(2, '0')}
            </div>
          </div>

          <div className="p-6 sm:p-8 md:p-10">
            <h3 className="text-2xl font-extrabold leading-tight text-brand-text md:text-3xl lg:text-4xl">
              {homeProjects[activeProjectIndex].title}
            </h3>
            <p className="mt-4 text-base leading-7 text-brand-muted md:text-lg">
              {homeProjects[activeProjectIndex].text}
            </p>

            <div className="mt-6 rounded-xl bg-brand-blueSoft/20 px-5 py-4 ring-1 ring-brand-blue/25">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-blueDark">Результат</p>
              <p className="mt-1.5 text-sm font-semibold leading-6 text-brand-text md:text-base">
                {homeProjects[activeProjectIndex].result}
              </p>
            </div>

            <a 
              href="#cta" 
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-blue px-6 py-3 text-sm font-bold text-white shadow-glow transition hover:brightness-110"
            >
              Хочу похожий проект
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <path d="M6 3l5 5-5 5" />
              </svg>
            </a>
          </div>
        </div>
      </article>

      {/* Превью других кейсов */}
      <div className="mt-5 flex items-center justify-center gap-3 sm:gap-4">
        {homeProjects.map((project, index) => (
          <button
            key={project.title}
            type="button"
            onClick={() => setActiveProjectIndex(index)}
            className={`group relative overflow-hidden rounded-lg transition-all duration-300 ${
              index === activeProjectIndex 
                ? 'h-20 w-28 ring-2 ring-brand-blue shadow-glow sm:h-24 sm:w-36' 
                : 'h-16 w-24 opacity-60 hover:opacity-100 sm:h-20 sm:w-32'
            }`}
            aria-label={`Показать ${project.title}`}
          >
            <img 
              src={project.image} 
              alt={project.alt} 
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" 
            />
            <div className={`absolute inset-0 bg-gradient-to-t transition-opacity ${
              index === activeProjectIndex ? 'from-brand-blue/40 to-transparent' : 'from-black/30 to-transparent'
            }`} />
            <span className="absolute bottom-1 left-1 text-[10px] font-bold text-white sm:bottom-1.5 sm:left-1.5 sm:text-xs">
              {String(index + 1).padStart(2, '0')}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

