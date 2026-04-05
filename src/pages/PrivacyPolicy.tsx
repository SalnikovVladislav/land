import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function PrivacyPolicy() {
  useEffect(() => {
    document.title = 'Политика конфиденциальности | Строители Самара';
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
            Политика конфиденциальности
          </h1>
          
          <p className="mt-4 text-sm text-brand-muted">
            Дата последнего обновления: 5 апреля 2026 года
          </p>

          <div className="prose prose-sm mt-8 max-w-none text-brand-text">
            <h2 className="text-2xl font-bold">1. Общие положения</h2>
            <p className="mt-3 leading-7">
              Настоящая Политика конфиденциальности персональных данных (далее — Политика) 
              действует в отношении всей информации, которую Строители Самара (далее — Компания) 
              может получить о пользователе во время использования сайта.
            </p>

            <h2 className="mt-8 text-2xl font-bold">2. Собираемая информация</h2>
            <p className="mt-3 leading-7">
              При заполнении форм на сайте мы можем собирать следующую информацию:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Имя</li>
              <li>Контактный телефон</li>
              <li>Комментарии и пожелания</li>
            </ul>

            <h2 className="mt-8 text-2xl font-bold">3. Цели сбора информации</h2>
            <p className="mt-3 leading-7">
              Персональные данные пользователя используются для:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Связи с пользователем для уточнения деталей заказа</li>
              <li>Предоставления информации об услугах</li>
              <li>Подготовки коммерческого предложения</li>
              <li>Улучшения качества обслуживания</li>
            </ul>

            <h2 className="mt-8 text-2xl font-bold">4. Защита персональных данных</h2>
            <p className="mt-3 leading-7">
              Компания принимает все необходимые меры для защиты персональных данных пользователей 
              от неправомерного доступа, изменения, раскрытия или уничтожения. Доступ к персональным 
              данным имеют только уполномоченные сотрудники.
            </p>

            <h2 className="mt-8 text-2xl font-bold">5. Передача данных третьим лицам</h2>
            <p className="mt-3 leading-7">
              Компания не передает персональные данные пользователей третьим лицам, за исключением 
              случаев, предусмотренных законодательством Российской Федерации.
            </p>

            <h2 className="mt-8 text-2xl font-bold">6. Срок хранения данных</h2>
            <p className="mt-3 leading-7">
              Персональные данные хранятся в течение срока, необходимого для достижения целей их сбора, 
              либо в течение срока, установленного законодательством.
            </p>

            <h2 className="mt-8 text-2xl font-bold">7. Права пользователя</h2>
            <p className="mt-3 leading-7">
              Пользователь имеет право:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Получать информацию о хранящихся персональных данных</li>
              <li>Требовать уточнения или удаления персональных данных</li>
              <li>Отозвать согласие на обработку персональных данных</li>
            </ul>

            <h2 className="mt-8 text-2xl font-bold">8. Контактная информация</h2>
            <p className="mt-3 leading-7">
              По вопросам обработки персональных данных вы можете связаться с нами по телефону:{' '}
              <a href="tel:+79379993966" className="font-semibold text-brand-blue hover:underline">
                +7 (937) 999-39-66
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

