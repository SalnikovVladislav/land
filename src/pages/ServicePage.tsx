import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import CTA from '../components/CTA';
import ProjectsShowcase from '../components/ProjectsShowcase';
import {
  otherServices,
  phoneDisplay,
  phoneHref,
  ServicePageContent,
  homeHeroHighlights,
  teamMembers,
  teamInfo,
} from '../content';

function TeamIcon({ name }: { name: (typeof teamMembers)[number]['icon'] }) {
  const shared = 'h-5 w-5 text-brand-blueDark';

  switch (name) {
    case 'welder':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={shared} aria-hidden="true">
          <path d="M3 14h8l4 4h6" />
          <path d="M6 10l2-2 2 2" />
          <path d="M16 8l2 2" />
        </svg>
      );
    case 'carpenter':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={shared} aria-hidden="true">
          <path d="M4 16l8-8 8 8" />
          <path d="M8 12l4 4" />
          <path d="M14 6l4 4" />
        </svg>
      );
    case 'builder':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={shared} aria-hidden="true">
          <rect x="4" y="11" width="16" height="8" rx="1" />
          <path d="M8 11V8h8v3" />
        </svg>
      );
    case 'engineer':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={shared} aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 4v3M12 17v3M4 12h3M17 12h3M6.4 6.4l2.1 2.1M15.5 15.5l2.1 2.1M17.6 6.4l-2.1 2.1M8.5 15.5l-2.1 2.1" />
        </svg>
      );
    case 'designer':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={shared} aria-hidden="true">
          <path d="M4 6h16v12H4z" />
          <path d="M8 10h8M8 14h5" />
        </svg>
      );
    case 'installer':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={shared} aria-hidden="true">
          <path d="M4 18l6-6" />
          <path d="M9 7l2-2 6 6-2 2z" />
          <path d="M14 14l6 6" />
        </svg>
      );
    case 'electrician':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={shared} aria-hidden="true">
          <path d="M13 3L7 13h4l-1 8 7-11h-4l0-7z" />
        </svg>
      );
    case 'roofer':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={shared} aria-hidden="true">
          <path d="M3 12l9-7 9 7" />
          <path d="M6 11v8h12v-8" />
        </svg>
      );
    default:
      return null;
  }
}

type ServicePageProps = {
  content: ServicePageContent;
};

function ServicePage({ content }: ServicePageProps) {
  const additionalServices = otherServices.filter((service) => service.to !== content.slug);

  useEffect(() => {
    document.title = `${content.menuLabel} | Строители Самара`;
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute('content', content.heroText);
    }
  }, [content.menuLabel, content.heroText]);


  return (
    <div className="page-shell">
      <section className="hero-grid hero-section lg:gap-3">
        <div className="bg-white/70 px-3 py-4 text-brand-text sm:px-4 sm:py-5 md:px-8 md:py-8">
          <h1 className="text-2xl font-extrabold leading-tight md:text-4xl text-brand-accent">{content.heroTitle}</h1>
          <p className="mt-3 max-w-2xl text-sm font-medium leading-6 text-brand-muted md:text-base">{content.heroText}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a href="#cta" className="bg-emerald-700 px-5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-800 md:text-sm">
              Получить расчёт
            </a>
            <a href={phoneHref} className="bg-brand-blueSoft/20 px-5 py-2 text-xs font-semibold text-brand-text hover:bg-brand-blueSoft/35 md:text-sm">
              {phoneDisplay}
            </a>
          </div>

          <div className="mt-4 grid gap-2 sm:mt-6 sm:gap-3 md:grid-cols-2">
            {homeHeroHighlights.map((item) => (
              <article key={item.title} className="rounded-2xl bg-brand-blueSoft/55 p-4 shadow-soft transition hover:shadow-card">
                <h2 className="text-base font-extrabold text-brand-accent md:text-lg">{item.title}</h2>
                <p className="mt-1 text-xs leading-5 text-brand-muted md:text-sm">{item.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="rounded-[14px]">
          <img src={content.heroImage} alt={content.heroAlt} className="object-cover" />
        </div>
      </section>

      <section className="section-shell">
        <div className="section-heading-row">
          <div>
            <h2 className="section-title">Почему выбирают нашу команду</h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-brand-muted md:text-lg">
              На каждой странице услуги мы показываем понятные преимущества, реальные кейсы и следующий шаг для быстрой заявки.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:mt-8 sm:gap-4 md:gap-5 md:grid-cols-2">
          {content.advantages.map((item, index) => (
            <article
              key={item.title}
              className="relative overflow-hidden rounded-2xl bg-[#1f1a14] px-5 py-5 text-white shadow-[0_16px_34px_rgba(33,23,12,0.36)] ring-1 ring-[#3a2f23]"
            >
              <div className="absolute right-0 top-0 h-20 w-20 bg-gradient-to-br from-brand-blue/30 to-transparent" aria-hidden="true" />
              <div className="flex items-start justify-between gap-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue/85 text-lg font-bold text-brand-text shadow-inner">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <div className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-white/90">
                  Преимущество
                </div>
              </div>
              <h3 className="mt-5 text-2xl font-extrabold leading-tight text-white">{item.title}</h3>
              <p className="mt-2 text-base leading-7 text-white/80">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <ProjectsShowcase />

      <section className="section-shell bg-gradient-to-br from-white via-brand-blueSoft/18 to-[#fff2df]">
        <div className="section-heading-row">
          <div>
            <p className="inline-flex items-center gap-2 bg-white/90 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-brand-blueDark shadow-soft backdrop-blur-sm">
              <span className="h-1.5 w-1.5 bg-brand-blue" />
              Команда и ресурсы
            </p>
            <h2 className="section-title">{teamInfo.title}</h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-brand-muted md:text-lg">
              {teamInfo.description}
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {teamMembers.map((member) => (
            <article
              key={member.title}
              className="content-card relative overflow-hidden bg-gradient-to-b from-white to-[#fff8ef] ring-1 ring-[#f1d7b8] shadow-[0_16px_38px_rgba(98,50,8,0.14)]"
            >
              <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-brand-blue/55 to-brand-blue/15" aria-hidden="true" />
              <div className="flex items-center gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blueSoft/45 shadow-inner">
                  <TeamIcon name={member.icon} />
                </div>
                <h3 className="text-lg font-extrabold text-brand-text">{member.title}</h3>
              </div>
              <p className="mt-2 text-sm text-brand-muted">{member.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex items-center gap-3" aria-hidden="true">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-brand-line to-brand-line" />
          <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-muted ring-1 ring-brand-line">
            Ресурсы команды
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-brand-line to-brand-line" />
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-white/85 px-5 py-5 shadow-soft ring-1 ring-brand-line">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-blueSoft/35 text-brand-blueDark">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
                  <path d="M3 20h18" />
                  <path d="M5 20V8h14v12" />
                  <path d="M9 8V5h6v3" />
                  <path d="M12 12v3" />
                </svg>
              </span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-muted">Ресурс 01</p>
                <p className="text-sm font-extrabold uppercase tracking-[0.12em] text-brand-blueDark">Площадки</p>
              </div>
            </div>
            <p className="mt-3 text-base font-medium leading-7 text-brand-text">{teamInfo.facilities}</p>
          </div>
          <div className="rounded-2xl bg-white/85 px-5 py-5 shadow-soft ring-1 ring-brand-line">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-blueSoft/35 text-brand-blueDark">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
                  <path d="M3 16h9v4H3z" />
                  <path d="M12 18h4l2-3h3" />
                  <circle cx="7" cy="21" r="1" />
                  <circle cx="16" cy="21" r="1" />
                  <path d="M15 10l2-2" />
                </svg>
              </span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-muted">Ресурс 02</p>
                <p className="text-sm font-extrabold uppercase tracking-[0.12em] text-brand-blueDark">Оборудование</p>
              </div>
            </div>
            <p className="mt-3 text-base font-medium leading-7 text-brand-text">{teamInfo.equipment}</p>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="section-heading-row">
          <div>
            <h2 className="section-title">Дополнительные услуги Бригады</h2>
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:gap-4 md:gap-6 md:grid-cols-3">
          {additionalServices.map((service) => (
            <article key={service.title} className="content-card bg-white/95">
              <img
                src={service.image}
                alt={service.alt}
                className="additional-service-img h-44 w-full object-cover"
              />
              <h3 className="mt-5 text-2xl font-bold text-brand-text">{service.title}</h3>
              <p className="mt-3 text-base leading-7 text-brand-muted">{service.text}</p>
              <Link to={service.to} className="mt-5 inline-flex text-sm font-semibold text-brand-blueDark">
                Подробнее →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <CTA title={content.formTitle} description={content.formText} />
    </div>
  );
}

export default ServicePage;

