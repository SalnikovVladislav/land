import { useEffect, useState } from 'react';

type GiftBannerProps = {
  onOpenQuiz: () => void;
  onShowHeaderBadge: () => void;
};

export default function GiftBanner({ onOpenQuiz, onShowHeaderBadge }: GiftBannerProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Показываем плашку через 8 секунд после загрузки
    const timer = setTimeout(() => {
      const hasSeenGift = sessionStorage.getItem('giftBannerSeen');
      if (!hasSeenGift) {
        setIsVisible(true);
      }
    }, 8000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem('giftBannerSeen', 'true');
    onShowHeaderBadge(); // Показываем значок в шапке
  };

  const handleOpenQuiz = () => {
    setIsVisible(false);
    onOpenQuiz();
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slide-up">
      <div className="relative max-w-sm overflow-hidden rounded-2xl bg-gradient-to-br from-white via-[#fff9f2] to-[#fff3e6] shadow-[0_20px_60px_rgba(255,159,26,0.4)] ring-2 ring-brand-blue/30">
        <button
          onClick={handleClose}
          className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-white/80 text-brand-text transition hover:bg-white hover:text-brand-blue"
          aria-label="Закрыть"
        >
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>

        <div className="p-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 px-3 py-1 text-white shadow-sm">
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor">
              <path d="M8 0l2 5 5.5.8-4 3.9.9 5.3L8 12.5 3.6 15l.9-5.3-4-3.9L6 5z" />
            </svg>
            <span className="text-xs font-bold uppercase tracking-wider">Подарок</span>
          </div>

          <h3 className="mt-3 text-xl font-extrabold leading-tight text-brand-text">
            Пройдите квиз за 30 секунд
          </h3>
          <p className="mt-2 text-sm leading-6 text-brand-muted">
            Ответьте на 3 вопроса и получите <span className="font-bold text-brand-blue">скидку 10%</span> на первый заказ
          </p>

          <button
            onClick={handleOpenQuiz}
            className="mt-4 w-full rounded-xl bg-gradient-to-r from-brand-blue to-brand-accentSoft px-5 py-3 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5 hover:brightness-110"
          >
            Начать квиз →
          </button>
        </div>
      </div>
    </div>
  );
}

