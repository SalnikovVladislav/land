import { FormEvent, useState } from 'react';

type FormState = {
  name: string;
  phone: string;
  comment: string;
  consent: boolean;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: '',
  phone: '',
  comment: '',
  consent: false,
};

function normalizePhone(value: string): string {
  return value.replace(/\D/g, '');
}

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Укажи имя (минимум 2 символа).';
  }

  const phone = normalizePhone(values.phone);
  if (!(phone.length === 11 && (phone.startsWith('7') || phone.startsWith('8')))) {
    errors.phone = 'Укажи телефон в формате +7 (999) 999-99-99.';
  }

  if (!values.consent) {
    errors.consent = 'Нужно согласие на обработку данных.';
  }

  return errors;
}

function CTA() {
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
    <section id="cta" className="section-card mt-12 scroll-mt-28 p-8 shadow-glow md:mt-16 md:p-10">
      <h2 className="section-title text-center text-3xl md:text-4xl">Оставьте заявку на расчет участка</h2>
      <p className="section-subtitle mx-auto text-center">
        Свяжемся с вами, уточним задачи и предложим оптимальный формат работ: от одной услуги
        до полного проекта под ключ.
      </p>

      <form className="mx-auto mt-8 grid max-w-2xl gap-4" onSubmit={handleSubmit} noValidate>
        <label className="grid gap-2">
          <span className="text-sm text-brand-muted">Имя</span>
          <input
            type="text"
            name="name"
            value={values.name}
            onChange={(event) => setValues((prev) => ({ ...prev, name: event.target.value }))}
            className="rounded-xl border border-brand-line bg-brand-bg/80 px-4 py-3 text-brand-text outline-none transition focus:border-brand-accent"
            placeholder="Например, Алексей"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name ? (
            <span id="name-error" className="text-sm text-rose-300">
              {errors.name}
            </span>
          ) : null}
        </label>

        <label className="grid gap-2">
          <span className="text-sm text-brand-muted">Телефон</span>
          <input
            type="tel"
            name="phone"
            value={values.phone}
            onChange={(event) => setValues((prev) => ({ ...prev, phone: event.target.value }))}
            className="rounded-xl border border-brand-line bg-brand-bg/80 px-4 py-3 text-brand-text outline-none transition focus:border-brand-accent"
            placeholder="+7 (937) 999-39-66"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
          />
          {errors.phone ? (
            <span id="phone-error" className="text-sm text-rose-300">
              {errors.phone}
            </span>
          ) : null}
        </label>

        <label className="grid gap-2">
          <span className="text-sm text-brand-muted">Комментарий (необязательно)</span>
          <textarea
            name="comment"
            value={values.comment}
            onChange={(event) => setValues((prev) => ({ ...prev, comment: event.target.value }))}
            className="min-h-24 rounded-xl border border-brand-line bg-brand-bg/80 px-4 py-3 text-brand-text outline-none transition focus:border-brand-accent"
            placeholder="Например: участок 12 соток, нужен газон и автополив"
          />
        </label>

        <label className="flex items-start gap-3 rounded-xl border border-brand-line bg-brand-bg/50 p-4">
          <input
            type="checkbox"
            name="consent"
            checked={values.consent}
            onChange={(event) => setValues((prev) => ({ ...prev, consent: event.target.checked }))}
            className="mt-1 h-4 w-4 rounded border-brand-line bg-brand-bg text-brand-accent"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'consent-error' : undefined}
          />
          <span className="text-sm text-brand-muted">Согласен на обработку персональных данных.</span>
        </label>
        {errors.consent ? (
          <span id="consent-error" className="text-sm text-rose-300">
            {errors.consent}
          </span>
        ) : null}

        <button
          type="submit"
          className="mt-2 rounded-xl bg-brand-accent px-6 py-3 font-semibold text-[#231a0d] transition hover:bg-brand-accentSoft"
        >
          Отправить заявку
        </button>

        {isSubmitted ? (
          <p className="rounded-xl border border-brand-moss/50 bg-brand-moss/15 px-4 py-3 text-sm text-brand-text">
            Спасибо! Заявка отправлена. Мы свяжемся с вами по указанному телефону.
          </p>
        ) : null}
      </form>
    </section>
  );
}

export default CTA;
