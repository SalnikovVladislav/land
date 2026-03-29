import { useState } from 'react';

const links = [
  { href: '#services', label: 'Услуги' },
  { href: '#gallery', label: 'Галерея' },
  { href: '#projects', label: 'Проекты' },
  { href: '#cta', label: 'Контакты' },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* ── верхняя утилитарная полоска ── */}
      <div className="hidden border-b border-brand-line/60 bg-brand-elevated/95 md:block">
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
      <div className="border-b border-brand-line/80 bg-brand-surface/95 backdrop-blur-xl">
        <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-6 py-3 md:px-10">

          {/* левая навигация (desktop) */}
          <nav className="hidden items-center gap-7 md:flex">
            {links.slice(0, 2).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative text-sm font-medium text-brand-muted transition hover:text-brand-text"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-brand-accent transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* мобильная кнопка бургер */}
          <button
            onClick={() => setOpen(!open)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-lg border border-brand-line bg-brand-elevated/60 md:hidden"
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
          <nav className="hidden items-center justify-end gap-7 md:flex">
            {links.slice(2).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative text-sm font-medium text-brand-muted transition hover:text-brand-text"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-brand-accent transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a
              href="#cta"
              className="ml-2 rounded-xl border border-brand-accent bg-brand-accent px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-accentSoft"
            >
              Оставить заявку
            </a>
          </nav>

          {/* мобильная кнопка звонка */}
          <div className="flex justify-end md:hidden">
            <a
              href="tel:+79379993966"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-brand-line bg-brand-elevated/60 text-brand-muted transition hover:text-brand-accent"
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
        className={`overflow-hidden border-b border-brand-line/80 bg-brand-surface/98 backdrop-blur-xl transition-all duration-300 md:hidden ${open ? 'max-h-80' : 'max-h-0'}`}
      >
        <ul className="flex flex-col divide-y divide-brand-line/50 px-6">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3.5 text-base font-medium text-brand-text transition hover:text-brand-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="py-4">
            <a
              href="tel:+79379993966"
              className="block text-sm font-medium text-brand-muted"
            >
              +7 (937) 999-39-66
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

export default Navbar;
