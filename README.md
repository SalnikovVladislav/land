# Land (React + TypeScript + Tailwind)

Стартовый лендинг на `React + TypeScript + Tailwind CSS` с якорной навигацией и формой заявки.

## Что внутри

- Vite для быстрой разработки
- Sticky navbar + плавный скролл между секциями
- Форма заявки с клиентской валидацией (`name`, `phone`, `comment`, `consent`)
- ESLint + TypeScript typecheck
- Vitest + Testing Library для базовых тестов

## Быстрый старт

```powershell
npm install
npm run dev
```

## Проверки

```powershell
npm run lint
npm run typecheck
npm run test
npm run build
```

## Структура

- `src/components/Navbar.tsx` - фиксированное меню с якорями
- `src/components/Hero.tsx` - главный баннер с УТП
- `src/components/Services.tsx` - список ландшафтных услуг
- `src/components/USP.tsx` - преимущества компании
- `src/components/Projects.tsx` - примеры стилистики проектов
- `src/components/FAQ.tsx` - ответы на частые вопросы
- `src/components/CTA.tsx` - форма заявки и валидация
- `src/components/CTA.test.tsx` - тесты валидации и успешного submit
- `public/privacy.html` - политика конфиденциальности
- `public/personal-data-consent.html` - согласие на обработку ПДн

## Деплой

### Vercel

- В корне уже есть `vercel.json`
- Build command: `npm run build`
- Output directory: `dist`

### Netlify

- В корне уже есть `netlify.toml`
- Build command: `npm run build`
- Publish directory: `dist`
- Добавлен redirect для SPA (`/* -> /index.html`)
