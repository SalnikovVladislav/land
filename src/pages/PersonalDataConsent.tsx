import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function PersonalDataConsent() {
  useEffect(() => {
    document.title = 'Согласие на обработку персональных данных | Строители Самара';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-brand-bg py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blueDark transition hover:text-brand-blue"
        >
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <path d="M10 3l-5 5 5 5" />
          </svg>
          Вернуться на главную
        </Link>

        <div className="mt-8 rounded-2xl bg-white px-6 py-8 shadow-card ring-1 ring-brand-line sm:px-10 sm:py-12">
          <h1 className="text-3xl font-extrabold leading-tight text-brand-text sm:text-4xl">
            Согласие на обработку персональных данных
          </h1>
          
          <p className="mt-4 text-sm text-brand-muted">
            Дата последнего обновления: 5 апреля 2026 года
          </p>

          <div className="prose prose-sm mt-8 max-w-none text-brand-text">
            <p className="leading-7">
              Настоящим я, в соответствии с требованиями Федерального закона от 27.07.2006 г. № 152-ФЗ 
              «О персональных данных», даю свое согласие на обработку моих персональных данных 
              Компанией «Строители Самара» (далее — Оператор).
            </p>

            <h2 className="mt-8 text-2xl font-bold">1. Перечень персональных данных</h2>
            <p className="mt-3 leading-7">
              Я даю согласие на обработку следующих персональных данных:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Фамилия, имя, отчество</li>
              <li>Контактный телефон</li>
              <li>Адрес электронной почты (при указании)</li>
              <li>Комментарии и пожелания</li>
            </ul>

            <h2 className="mt-8 text-2xl font-bold">2. Цели обработки персональных данных</h2>
            <p className="mt-3 leading-7">
              Персональные данные обрабатываются Оператором в следующих целях:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Связь с пользователем для уточнения деталей заказа</li>
              <li>Предоставление информации об услугах Компании</li>
              <li>Подготовка коммерческого предложения</li>
              <li>Заключение и исполнение договоров</li>
              <li>Консультирование по вопросам оказания услуг</li>
            </ul>

            <h2 className="mt-8 text-2xl font-bold">3. Способы обработки персональных данных</h2>
            <p className="mt-3 leading-7">
              Оператор осуществляет обработку персональных данных следующими способами:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Сбор, запись</li>
              <li>Систематизация, накопление, хранение</li>
              <li>Уточнение (обновление, изменение)</li>
              <li>Извлечение, использование</li>
              <li>Блокирование, удаление, уничтожение</li>
            </ul>

            <p className="mt-5 leading-7">
              Обработка персональных данных может осуществляться как с использованием средств 
              автоматизации, так и без использования таких средств.
            </p>

            <h2 className="mt-8 text-2xl font-bold">4. Срок действия согласия</h2>
            <p className="mt-3 leading-7">
              Настоящее согласие действует с момента его предоставления и до момента его отзыва. 
              Согласие может быть отозвано мной в любое время путем направления письменного 
              уведомления Оператору.
            </p>

            <h2 className="mt-8 text-2xl font-bold">5. Порядок отзыва согласия</h2>
            <p className="mt-3 leading-7">
              Я понимаю, что могу отозвать настоящее согласие путем направления письменного 
              заявления Оператору по телефону{' '}
              <a href="tel:+79379993966" className="font-semibold text-brand-blue hover:underline">
                +7 (937) 999-39-66
              </a>{' '}
              или на электронную почту.
            </p>

            <h2 className="mt-8 text-2xl font-bold">6. Последствия отзыва согласия</h2>
            <p className="mt-3 leading-7">
              Я понимаю, что в случае отзыва согласия на обработку персональных данных Оператор 
              вправе продолжить обработку персональных данных без моего согласия при наличии 
              оснований, указанных в пунктах 2 – 11 части 1 статьи 6, части 2 статьи 10 и части 2 
              статьи 11 Федерального закона №152-ФЗ «О персональных данных».
            </p>

            <div className="mt-10 rounded-xl bg-brand-blueSoft/20 px-6 py-5 ring-1 ring-brand-blue/25">
              <p className="text-sm font-semibold leading-7">
                Заполняя форму на сайте и отправляя свои персональные данные, я подтверждаю, 
                что ознакомлен с положениями настоящего Согласия и принимаю их.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

