
export default function FloatingMenu() {
  const phoneHref = 'tel:+79379993966';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {/* Телефон */}
      <a
        href={phoneHref}
        className="group flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-brand-blue to-brand-accentSoft text-white shadow-[0_8px_24px_rgba(255,159,26,0.4)] transition-all duration-300 hover:scale-110 hover:shadow-[0_12px_32px_rgba(255,159,26,0.5)]"
        aria-label="Позвонить"
      >
        <svg viewBox="0 0 16 16" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 3.5C2 2.67 2.67 2 3.5 2h1.8c.4 0 .76.24.92.6l.96 2.4c.14.36.08.76-.16 1.06l-.8.96c.48.96 1.2 1.68 2.16 2.16l.96-.8c.3-.24.7-.3 1.06-.16l2.4.96c.36.16.6.52.6.92v1.8c0 .83-.67 1.5-1.5 1.5C5.82 14 2 10.18 2 3.5z" />
        </svg>
      </a>

      {/* Кнопка вверх */}
      <button
        onClick={scrollToTop}
        className="group flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-brand-blue to-brand-accentSoft text-white shadow-[0_8px_24px_rgba(255,159,26,0.4)] transition-all duration-300 hover:scale-110 hover:shadow-[0_12px_32px_rgba(255,159,26,0.5)]"
        aria-label="Наверх"
      >
        <svg viewBox="0 0 16 16" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M8 12V4M4 8l4-4 4 4" />
        </svg>
      </button>
    </div>
  );
}

