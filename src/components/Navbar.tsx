import { useState } from 'react';

const links = [
  { href: '/',         label: 'Главная',  isHome: true,  hasDropdown: false },
  { href: '#services', label: 'Услуги',   isHome: false, hasDropdown: true  },
  { href: '#gallery',  label: 'Галерея',  isHome: false, hasDropdown: true  },
  { href: '#projects', label: 'Проекты',  isHome: false, hasDropdown: true  },
  { href: '#cta',      label: 'Контакты', isHome: false, hasDropdown: false },
];

// Маленький шеврон вниз
function Chevron() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="h-3 w-3 flex-shrink-0 text-brand-muted/60 transition-transform duration-200 group-hover:rotate-180 group-hover:text-brand-muted"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 6l4 4 4-4" />
    </svg>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  // Рендер одной ссылки десктопного меню
  function NavLink({ href, label, isHome, hasDropdown }: typeof links[0]) {
    if (isHome) {
      return (
        <a
          href={href}
          className="flex items-center gap-1 rounded-full bg-brand-blue/20 px-4 py-2 text-sm font-bold text-brand-blueDark ring-1 ring-brand-blue/40 transition duration-200 hover:bg-brand-blue/35"
        >
          Главная
        </a>
      );
    }
    return (
      <a
        href={href}
        className="group relative flex items-center gap-1 text-sm font-medium text-brand-muted transition hover:text-brand-text"
      >
        {label}
        {hasDropdown && <Chevron />}
        <span className="absolute -bottom-[13px] left-0 h-[2px] w-0 bg-brand-blue transition-all duration-300 group-hover:w-full" />
      </a>
    );
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* ── верхняя утилитарная полоска ── */}
      <div className="hidden bg-brand-elevated/95 md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-10 py-1.5 text-xs text-brand-muted">
          <span className="tracking-wide">Самара и Самарская область</span>
          <a
            href="tel:+79379993966"
            className="flex items-center gap-1.5 font-medium tracking-wide transition hover:text-brand-accent"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.21c1.21.49 2.53.76 3.88.76a1 1 0 011 1V20a1 1 0 01-1 1C10.18 21 3 13.82 3 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.36.27 2.68.76 3.88a1 1 0 01-.21 1.11l-2.43 2.8z"/>
            </svg>
            +7 (937) 999-39-66
          </a>
        </div>
      </div>

      {/* ── главная полоса ── */}
      <div className="bg-brand-surface/95 backdrop-blur-xl">
        <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-6 py-3 md:px-10">

          {/* левая навигация (desktop) */}
          <nav className="hidden items-center gap-6 md:flex">
            {links.slice(0, 3).map((link) => (
              <NavLink key={link.href} {...link} />
            ))}
          </nav>

          {/* мобильная кнопка бургер */}
          <button
            onClick={() => setOpen(!open)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-lg bg-brand-elevated/60 md:hidden"
            aria-label="Меню"
          >
            <span className={`block h-0.5 w-5 bg-brand-text transition-all duration-300 ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`block h-0.5 w-5 bg-brand-text transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-5 bg-brand-text transition-all duration-300 ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>

          {/* центральный логотип */}
          <a href="#hero" className="group flex flex-col items-center justify-center gap-0.5">
            <span className="font-display text-2xl font-semibold leading-none tracking-wider text-brand-text transition group-hover:text-brand-accent md:text-3xl">
              Landscape
            </span>
            <span className="flex items-center gap-2">
              <span className="h-px w-8 bg-brand-accent/60" />
              <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-brand-muted">Studio</span>
              <span className="h-px w-8 bg-brand-accent/60" />
            </span>
          </a>

          {/* правая навигация + CTA (desktop) */}
          <nav className="hidden items-center justify-end gap-6 md:flex">
            {links.slice(3).map((link) => (
              <NavLink key={link.href} {...link} />
            ))}
            <a
              href="#cta"
              className="ml-2 rounded-xl bg-brand-accent px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-accentSoft"
            >
              Оставить заявку
            </a>
          </nav>

          {/* мобильная кнопка звонка */}
          <div className="flex justify-end md:hidden">
            <a
              href="tel:+79379993966"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-elevated/60 text-brand-muted transition hover:text-brand-accent"
              aria-label="Позвонить"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.21c1.21.49 2.53.76 3.88.76a1 1 0 011 1V20a1 1 0 01-1 1C10.18 21 3 13.82 3 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.36.27 2.68.76 3.88a1 1 0 01-.21 1.11l-2.43 2.8z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* ── мобильное меню ── */}
      <div
        className={`overflow-hidden bg-brand-surface/98 backdrop-blur-xl transition-all duration-300 md:hidden ${open ? 'max-h-96' : 'max-h-0'}`}
      >
        <ul className="flex flex-col px-6">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between py-3.5 text-base font-medium transition ${
                  link.isHome
                    ? 'font-semibold text-brand-blue'
                    : 'text-brand-text hover:text-brand-accent'
                }`}
              >
                {link.label}
                {link.hasDropdown && (
                  <svg viewBox="0 0 16 16" className="h-4 w-4 text-brand-muted/50" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 4l4 4-4 4" />
                  </svg>
                )}
              </a>
              {link.href !== links[links.length - 1].href && (
                <span className="block h-px bg-brand-line" />
              )}
            </li>
          ))}
          <li className="py-4">
            <a href="tel:+79379993966" className="block text-sm font-medium text-brand-muted">
              +7 (937) 999-39-66
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

export default Navbar;
