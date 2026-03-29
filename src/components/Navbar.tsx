const links = [
  { href: '#services', label: 'Услуги' },
  { href: '#projects', label: 'Проекты' },
  { href: '#faq', label: 'Вопросы' },
];

function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-brand-line/80 bg-brand-bg/85 backdrop-blur-lg">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#hero" className="font-display text-2xl font-semibold tracking-wide text-brand-accentSoft md:text-3xl">
          Landscape Studio
        </a>
        <ul className="hidden items-center gap-6 text-sm font-medium text-brand-muted md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition hover:text-brand-accentSoft">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a href="tel:+79379993966" className="text-sm font-semibold text-brand-text md:text-base">
            +7 (937) 999-39-66
          </a>
          <a
            href="#cta"
            className="hidden rounded-lg border border-brand-accent/40 bg-brand-accent px-4 py-2 text-sm font-semibold text-[#1f1608] transition hover:bg-brand-accentSoft md:inline-block"
          >
            Оставить заявку
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;

