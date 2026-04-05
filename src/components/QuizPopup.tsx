import { useEffect, useState } from 'react';
import { formatPhoneMask } from '../utils/phone';

type QuizStep = {
  question: string;
  options: string[];
};

const quizSteps: QuizStep[] = [
  {
    question: 'Какие работы вас интересуют?',
    options: ['Благоустройство участка', 'Ландшафтный дизайн', 'Автополив', 'Навесы и беседки'],
  },
  {
    question: 'Какая площадь участка?',
    options: ['До 6 соток', '6-10 соток', '10-20 соток', 'Более 20 соток'],
  },
  {
    question: 'Когда планируете начать?',
    options: ['В ближайший месяц', 'Через 1-3 месяца', 'Через 3-6 месяцев', 'Просто узнать цены'],
  },
];

type QuizPopupProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function QuizPopup({ isOpen, onClose }: QuizPopupProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [contactData, setContactData] = useState({ name: '', phone: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [hasCompletedBefore, setHasCompletedBefore] = useState(false);

  // Проверяем при открытии модалки, был ли квиз пройден ранее
  useEffect(() => {
    if (isOpen) {
      const completed = localStorage.getItem('quizCompleted');
      if (completed === 'true') {
        setHasCompletedBefore(true);
      } else {
        setHasCompletedBefore(false);
      }
    }
  }, [isOpen]);

  const handleSelectAnswer = (answer: string) => {
    setAnswers([...answers, answer]);
    if (currentStep < quizSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setCurrentStep(quizSteps.length); // Переход к форме
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactData.name.trim() && contactData.phone.trim()) {
      setIsSubmitted(true);
      localStorage.setItem('quizCompleted', 'true'); // Сохраняем факт прохождения
      setTimeout(() => {
        onClose();
        setIsSubmitted(false);
        setCurrentStep(0);
        setAnswers([]);
        setContactData({ name: '', phone: '' });
      }, 3000);
    }
  };

  const handleCloseModal = () => {
    onClose();
    setCurrentStep(0);
    setAnswers([]);
    setContactData({ name: '', phone: '' });
    setHasCompletedBefore(false);
  };

  const handleRetakeQuiz = () => {
    setHasCompletedBefore(false);
    setCurrentStep(0);
    setAnswers([]);
    setContactData({ name: '', phone: '' });
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Модалка с квизом */}
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
          <div className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
            <button
              onClick={handleCloseModal}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-brand-bg text-brand-text transition hover:bg-brand-line hover:text-brand-blue"
              aria-label="Закрыть"
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M4 4l8 8M12 4l-8 8" />
              </svg>
            </button>

            <div className="px-6 py-8 sm:px-10 sm:py-10">
              {/* Экран для уже завершенного квиза */}
              {hasCompletedBefore && (
                <div className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                    <svg viewBox="0 0 24 24" className="h-8 w-8 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  </div>
                  
                  <h2 className="mt-4 text-2xl font-extrabold leading-tight text-brand-text">
                    Вы уже прошли квиз!
                  </h2>
                  
                  <p className="mt-3 text-base leading-7 text-brand-muted">
                    Ваша скидка 10% уже активирована. Мы свяжемся с вами в ближайшее время.
                  </p>

                  <div className="mt-6 rounded-xl bg-brand-blueSoft/20 px-5 py-4 ring-1 ring-brand-blue/25">
                    <p className="text-sm font-semibold leading-6 text-brand-text">
                      💡 Хотите пройти квиз еще раз с другими параметрами?
                    </p>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <button
                      type="button"
                      onClick={handleRetakeQuiz}
                      className="rounded-xl bg-gradient-to-r from-brand-blue to-brand-accentSoft px-6 py-3.5 text-base font-bold text-white shadow-glow transition hover:-translate-y-0.5 hover:brightness-110"
                    >
                      Пройти квиз еще раз
                    </button>
                    
                    <button
                      type="button"
                      onClick={handleCloseModal}
                      className="rounded-xl bg-white px-6 py-3.5 text-base font-semibold text-brand-text ring-1 ring-brand-line transition hover:bg-brand-blueSoft/10"
                    >
                      Закрыть
                    </button>
                  </div>
                </div>
              )}

              {/* Прогресс */}
              {!hasCompletedBefore && (
                <div className="mb-6 flex items-center gap-2">
                  {quizSteps.map((_, index) => (
                    <div
                      key={index}
                      className={`h-1.5 flex-1 rounded-full transition ${
                        index <= currentStep ? 'bg-brand-blue' : 'bg-brand-line'
                      }`}
                    />
                  ))}
                </div>
              )}

              {/* Вопросы */}
              {!hasCompletedBefore && currentStep < quizSteps.length && (
                <div>
                  <div className="inline-flex rounded-full bg-brand-blueSoft/30 px-3 py-1 text-xs font-bold text-brand-blueDark">
                    Вопрос {currentStep + 1} из {quizSteps.length}
                  </div>
                  <h2 className="mt-4 text-2xl font-extrabold leading-tight text-brand-text">
                    {quizSteps[currentStep].question}
                  </h2>

                  <div className="mt-6 grid gap-3">
                    {quizSteps[currentStep].options.map((option) => (
                      <button
                        key={option}
                        onClick={() => handleSelectAnswer(option)}
                        className="group rounded-xl bg-brand-bg px-5 py-4 text-left text-sm font-semibold text-brand-text ring-1 ring-brand-line transition hover:bg-brand-blueSoft/20 hover:ring-brand-blue/50"
                      >
                        <span className="flex items-center justify-between">
                          {option}
                          <svg viewBox="0 0 16 16" className="h-4 w-4 opacity-0 transition group-hover:opacity-100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                            <path d="M6 3l5 5-5 5" />
                          </svg>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Форма контактов */}
              {!hasCompletedBefore && currentStep === quizSteps.length && !isSubmitted && (
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 px-3 py-1.5 text-white shadow-sm">
                    <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor">
                      <path d="M8 0l2 5 5.5.8-4 3.9.9 5.3L8 12.5 3.6 15l.9-5.3-4-3.9L6 5z" />
                    </svg>
                    <span className="text-xs font-bold uppercase tracking-wider">Ваш подарок готов!</span>
                  </div>

                  <h2 className="mt-4 text-2xl font-extrabold leading-tight text-brand-text">
                    Получите скидку 10%
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-brand-muted">
                    Оставьте контакт — мы свяжемся с вами и расскажем как получить скидку
                  </p>

                  <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
                    <input
                      type="text"
                      value={contactData.name}
                      onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                      placeholder="Ваше имя"
                      className="rounded-xl bg-brand-bg px-4 py-3.5 text-sm font-medium text-brand-text placeholder:text-brand-muted/60 outline-none ring-1 ring-brand-line transition focus:ring-2 focus:ring-brand-blue/40"
                      required
                    />
                    <input
                      type="tel"
                      value={contactData.phone}
                      onChange={(e) => setContactData({ ...contactData, phone: formatPhoneMask(e.target.value) })}
                      placeholder="+7 (___) ___-__-__"
                      className="rounded-xl bg-brand-bg px-4 py-3.5 text-sm font-medium text-brand-text placeholder:text-brand-muted/60 outline-none ring-1 ring-brand-line transition focus:ring-2 focus:ring-brand-blue/40"
                      required
                    />

                    <button
                      type="submit"
                      className="mt-2 rounded-xl bg-gradient-to-r from-brand-blue to-brand-accentSoft px-6 py-4 text-base font-bold text-white shadow-glow transition hover:-translate-y-0.5 hover:brightness-110"
                    >
                      Получить скидку 10% →
                    </button>

                    <p className="text-center text-xs leading-relaxed text-brand-muted/70">
                      Нажимая кнопку, я принимаю условия{' '}
                      <a href="/privacy-policy" className="text-brand-blueDark/70 underline decoration-brand-blueDark/30 underline-offset-2 transition hover:text-brand-blue">
                        Политики конфиденциальности
                      </a>
                    </p>
                  </form>
                </div>
              )}

              {/* Успешная отправка */}
              {!hasCompletedBefore && isSubmitted && (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                    <svg viewBox="0 0 24 24" className="h-8 w-8 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  </div>
                  <h3 className="mt-4 text-2xl font-extrabold text-brand-text">Спасибо!</h3>
                  <p className="mt-2 text-sm text-brand-muted">
                    Ваша скидка 10% активирована.<br />Мы свяжемся с вами в ближайшее время.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
    </>
  );
}

