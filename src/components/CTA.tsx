import { FormEvent, useState } from 'react';
import { formatPhoneMask, normalizePhone } from '../utils/phone';

type CTAProps = {
  title?: string;
  description?: string;
};

type FormState = {
  name: string;
  phone: string;
  comment: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: '',
  phone: '',
  comment: '',
};

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Укажи имя (минимум 2 символа).';
  }

  const phone = normalizePhone(values.phone);
  if (!(phone.length === 11 && (phone.startsWith('7') || phone.startsWith('8')))) {
    errors.phone = 'Укажи телефон в формате +7 (999) 999-99-99.';
  }


  return errors;
}

function CTA({
  title = 'Оставьте заявку на расчёт работ',
  description = 'Свяжемся с вами, уточним задачу, подскажем по срокам и подготовим понятный ориентир по стоимости.',
}: CTAProps) {
  const telegramHref = 'https://t.me/+79379993966';
  const vkHref = 'https://vk.com/stroiteli_samara';
  const maxHref = 'https://max.ru';

  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setIsSubmitted(false);
      return;
    }

    setErrors({});
    setIsSubmitted(true);
    setValues(initialState);
  };

  return (
    <>
      {/* ── Мессенджеры ── */}
      <section className="section-shell !bg-transparent !p-0">
        <div className="overflow-hidden rounded-2xl bg-white px-5 py-7 ring-1 ring-brand-line sm:px-7 md:px-9 md:py-9">
          {/* status badge */}
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-muted">
              На связи каждый день
            </span>
          </div>

          <h3 className="mt-3 text-xl font-extrabold leading-snug text-brand-text md:text-2xl">
            Ответим в удобном мессенджере
          </h3>
          <p className="mt-1.5 max-w-lg text-sm leading-6 text-brand-muted">
            Напишите нам напрямую или заполните форму ниже — подскажем по работам, срокам и стоимости.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {/* Telegram */}
            <a
              href={telegramHref}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 rounded-xl bg-[#E8F5FD] px-5 py-3.5 ring-1 ring-[#BAD9F0] transition duration-200 hover:bg-[#229ED9] hover:ring-[#229ED9]"
            >
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[#229ED9] text-white group-hover:bg-white/20">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
              </span>
              <span className="text-sm font-semibold text-[#0E6FA5] group-hover:text-white">Telegram</span>
            </a>

            {/* ВКонтакте */}
            <a
              href={vkHref}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 rounded-xl bg-[#EAF0FF] px-5 py-3.5 ring-1 ring-[#BCC8F4] transition duration-200 hover:bg-[#0077FF] hover:ring-[#0077FF]"
            >
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[#0077FF] text-white group-hover:bg-white/20">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.862-.525-2.049-1.714-1.033-1.01-1.49-.9-1.49.33v1.57c0 .4-.13.57-1.18.57-1.728 0-3.65-.979-4.998-2.8-2.048-2.77-2.609-4.845-2.609-5.26 0-.215.09-.417.33-.417h1.744c.246 0 .34.113.435.382.478 1.38 1.278 2.59 1.608 2.59.127 0 .183-.055.183-.364v-2.078c-.034-.663-.384-.72-.384-.96 0-.18.15-.364.39-.364h2.75c.205 0 .275.107.275.357v2.806c0 .206.09.275.146.275.127 0 .232-.069.463-.3 1.426-1.612 2.44-4.098 2.44-4.098.067-.145.18-.277.385-.277h1.744c.525 0 .637.27.525.635-.215.998-2.276 3.908-2.276 3.908-.178.287-.24.42 0 .735.175.23.746.714 1.128 1.148.701.78 1.236 1.44 1.379 1.894.13.45-.09.677-.33.677z" />
                </svg>
              </span>
              <span className="text-sm font-semibold text-[#0055CC] group-hover:text-white">ВКонтакте</span>
            </a>

            {/* MAX */}
            <a
              href={maxHref}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 rounded-xl bg-[#F3E8FF] px-5 py-3.5 ring-1 ring-[#D8B4FE] transition duration-200 hover:bg-[#9333EA] hover:ring-[#9333EA]"
            >
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[#9333EA] text-white group-hover:bg-white/20">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.5 14h-1.875v-5.25l-2.625 3.375-2.625-3.375V16H7.5V8h1.875l2.625 3.375L14.625 8H16.5v8z" />
                </svg>
              </span>
              <span className="text-sm font-semibold text-[#7C3AED] group-hover:text-white">MAX</span>
            </a>
          </div>
        </div>
      </section>

      <section id="cta" className="section-shell !bg-transparent !p-0 scroll-mt-32">
        <div className="animate-rise overflow-hidden rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
          <div className="grid lg:grid-cols-[1.1fr_1fr]">

            {/* ── Левая панель: фото + преимущества ── */}
            <div className="relative min-h-[320px] lg:min-h-full">
              <img
                src="/images/main/blag.jpg"
                alt="Благоустройство участка"
                className="cta-bg-img absolute inset-0 h-full w-full object-cover brightness-50"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#0a1e0c]/95 via-[#0d2712]/88 to-[#102e16]/90" />

              <div className="relative z-10 flex h-full flex-col justify-between p-7 md:p-10 lg:p-12">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3.5 py-1.5 ring-1 ring-emerald-400/30 backdrop-blur-sm">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-300">
                      Бесплатная консультация
                    </span>
                  </div>

                  <h2 className="mt-5 text-2xl font-extrabold leading-tight text-white md:text-3xl lg:text-4xl">
                    {title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-white/65 md:text-base">
                    {description}
                  </p>
                </div>

                <ul className="mt-10 space-y-3.5">
                  {[
                    'Ответим в течение 30 минут',
                    'Бесплатный выезд на замер',
                    'Фиксированная цена в договоре',
                    'Гарантия на все виды работ',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm font-medium text-white/85">
                      <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500/30 to-emerald-600/20 ring-1 ring-emerald-400/40 backdrop-blur-sm">
                        <svg viewBox="0 0 12 12" className="h-3.5 w-3.5 text-emerald-300" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M2 6l3 3 5-5" />
                        </svg>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* ── Правая панель: форма ── */}
            <div className="bg-gradient-to-br from-white via-[#fffcf8] to-[#fff9f2] px-6 py-8 md:px-9 md:py-10 lg:px-10 lg:py-12">
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-blueSoft/25 px-3 py-1 ring-1 ring-brand-blue/15">
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-brand-blue" fill="currentColor" aria-hidden="true">
                  <path d="M8 0l2.5 5 5.5.8-4 3.9.9 5.3L8 12.5 3.1 15l.9-5.3-4-3.9 5.5-.8z" />
                </svg>
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand-blueDark">
                  Быстрая заявка
                </span>
              </div>

              <h3 className="mt-3 text-xl font-extrabold leading-snug text-brand-text md:text-2xl">
                Оставьте контакт — мы перезвоним
              </h3>

              <form className="mt-7 grid gap-3.5" onSubmit={handleSubmit} noValidate>
                <label className="grid gap-2">
                  <input
                    type="text"
                    name="name"
                    value={values.name}
                    onChange={(event) => setValues((prev) => ({ ...prev, name: event.target.value }))}
                    className="w-full rounded-xl bg-white px-4 py-3.5 text-sm font-medium text-brand-text placeholder:text-brand-muted/60 outline-none ring-1 ring-brand-line transition focus:ring-2 focus:ring-brand-blue/40"
                    placeholder="Ваше имя"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name ? (
                    <span id="name-error" className="text-xs font-medium text-rose-500">{errors.name}</span>
                  ) : null}
                </label>

                <label className="grid gap-2">
                  <input
                    type="tel"
                    name="phone"
                    value={values.phone}
                    onChange={(event) =>
                      setValues((prev) => ({ ...prev, phone: formatPhoneMask(event.target.value) }))
                    }
                    className="w-full rounded-xl bg-white px-4 py-3.5 text-sm font-medium text-brand-text placeholder:text-brand-muted/60 outline-none ring-1 ring-brand-line transition focus:ring-2 focus:ring-brand-blue/40"
                    placeholder="+7 (___) ___-__-__"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                  />
                  {errors.phone ? (
                    <span id="phone-error" className="text-xs font-medium text-rose-500">{errors.phone}</span>
                  ) : null}
                </label>

                <label className="grid gap-2">
                  <textarea
                    name="comment"
                    value={values.comment}
                    onChange={(event) => setValues((prev) => ({ ...prev, comment: event.target.value }))}
                    className="min-h-[90px] w-full resize-none rounded-xl bg-white px-4 py-3.5 text-sm font-medium text-brand-text placeholder:text-brand-muted/60 outline-none ring-1 ring-brand-line transition focus:ring-2 focus:ring-brand-blue/40"
                    placeholder="Комментарий (необязательно)"
                  />
                </label>

                <button
                  type="submit"
                  className="mt-2 w-full rounded-xl bg-gradient-to-r from-brand-blue to-brand-accentSoft px-6 py-4 text-base font-bold text-white shadow-[0_8px_24px_rgba(255,159,26,0.35)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(255,159,26,0.45)] hover:brightness-110 active:translate-y-0"
                >
                  <span className="flex items-center justify-center gap-2">
                    Получить бесплатную консультацию
                    <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                      <path d="M6 3l5 5-5 5" />
                    </svg>
                  </span>
                </button>

                {/* Полупрозрачный текст согласия */}
                <p className="text-center text-xs leading-relaxed text-brand-muted/70">
                  Нажимая кнопку, я принимаю условия{' '}
                  <a 
                    href="/privacy-policy" 
                    className="text-brand-blueDark/70 underline decoration-brand-blueDark/30 underline-offset-2 transition hover:text-brand-blue hover:decoration-brand-blue"
                  >
                    Политики конфиденциальности
                  </a>{' '}
                  и даю{' '}
                  <a 
                    href="/personal-data-consent" 
                    className="text-brand-blueDark/70 underline decoration-brand-blueDark/30 underline-offset-2 transition hover:text-brand-blue hover:decoration-brand-blue"
                  >
                    Согласие на обработку персональных данных
                  </a>.
                </p>

                {isSubmitted ? (
                  <div className="mt-2 overflow-hidden rounded-xl bg-gradient-to-r from-emerald-50 to-emerald-50/50 px-5 py-4 ring-1 ring-emerald-200 shadow-sm">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-emerald-500 text-white shadow-sm">
                        <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M3 8l4 4 6-6" />
                        </svg>
                      </span>
                      <p className="text-sm font-semibold leading-6 text-emerald-800">
                        Спасибо! Перезвоним в ближайшее время.
                      </p>
                    </div>
                  </div>
                ) : null}
              </form>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default CTA;
