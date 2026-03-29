# Land (React + TypeScript + Tailwind)

Лендинг на `React + TypeScript + Tailwind CSS` в светлой премиум-стилистике с коллажной подачей изображений.

## Что внутри

- Vite для быстрой разработки
- Светлая палитра и премиальная типографика
- Хаотичная (коллажная) сетка блоков и JPG-изображения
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
- `src/components/HeroCollage.tsx` - hero с фотоколлажем
- `src/components/ServicesFlow.tsx` - блок услуг в шахматной подаче
- `src/components/GalleryChaos.tsx` - хаотичная галерея референсов
- `src/components/ProjectsMosaic.tsx` - примеры направлений проектов
- `src/components/ProcessStrip.tsx` - этапы работы
- `src/components/CTA.tsx` - форма заявки и валидация
- `src/components/CTA.test.tsx` - тесты валидации и успешного submit
- `public/images/**` - тематические JPG-файлы для блоков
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
