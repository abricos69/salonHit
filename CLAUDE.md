# CLAUDE.md

Гайд по проекту для Claude Code (и для разработчиков).

## Что это

Сайт для **Салону краси «Хіт»** — салон краси в Києві, Оболонь (просп. Героїв, 2Д, метро «Почайна»).

Старий сайт: https://www.number1.in.ua/salon/par/ — **не копіюємо**, робимо свіжий сучасний редизайн.

**Це ДЕМО.** План: залити на хостинг і показати власнику салону. Якщо власник погодиться на редизайн — правки робитимемо за його фідбеком. Тож палітра та структура навмисно зроблені легко змінюваними; нічого тут не фінальне.

## Стек

- **Next.js 14 (App Router)** + **React 18** + **Tailwind CSS 3** (мова — **JS/JSX**, не TS).
- **Статичний експорт** (`output: 'export'` у `next.config.mjs`) → збірка кладе готовий сайт у папку `out/`. Сервер з Node на хостингу не потрібен.
- Шрифти: Playfair Display (заголовки) + Manrope (текст), обидва з кириличним підмножиною.
- Зображення: `next/image` (`fill`, `unoptimized` для експорту) + тематичні фото з Unsplash за прямими посиланнями (потребують інтернету при перегляді).
- Іконки: `lucide-react` (UI) + `react-icons/si` (бренд-мессенджери). Ручні SVG не використовуємо.
- Анімації: `framer-motion` (компонент `FadeIn`), тільки `transform`/`opacity`.
- Класи: `cn()` (`clsx` + `tailwind-merge`) у `src/lib/utils.js`.
- Двомовність UA/RU: перемикач у шапці, мова зберігається в `localStorage`. UA — мова за замовчуванням. Глобального стейту (Zustand) і API (TanStack Query) немає — сайт статичний.
- **Тема — лише світла** (за рішенням власника демо).

## Адаптовано під `web-dev-rules.md`

Застосовано: структура `src/` (features/components/hooks/lib/constants), один компонент — один файл (≤150 рядків), іменовані експорти (крім Next-сторінок), алиаси `@/`, роути через `PAGES` (`src/constants/pages.js`), `next/image`, `lucide-react`/`react-icons`, `cn()`, токени кольорів у Tailwind (без сирого hex у JSX), семантика/ARIA/`alt`, SEO-метадані на кожній сторінці, стабільні `key` з даних, `??`/`?.`.

N/A для статичного сайту-візитки (узгоджено): TanStack Query, Zustand, env+zod, TypeScript-типізація, тёмна тема.

## Команди

```bash
npm install      # один раз
npm run dev      # локальний перегляд: http://localhost:3000
npm run build    # збірка → статичні файли у out/
```

Деплой: вміст папки **`out/`** залити в корінь хостингу (public_html/www) через FTP або панель. Для Netlify/Vercel/GitHub Pages папка публікації — `out`.

## Структура / де що правити

Увесь код у `src/`:

- `src/constants/` — **головне місце для контенту** (усе двома мовами `{ uk, ru }`):
  - `brand.js` — назва, адреса, метро, графік, телефони, месенджери
  - `ui.js` — інтерфейсні написи (словник `UI`)
  - `images.js` — мапа `IMAGES` (id фото Unsplash)
  - `pages.js` — `PAGES`/`CATEGORY_SLUG` (усі роути, не хардкодити URL)
  - `promos.js`, `features.js`, `prices.js`, `serviceCategories.js`, `nav.js`
  - `services/` — детальні послуги (`hair.js`, `manicure.js`, `other.js`, `index.js`)
- `src/components/` — переиспользуемые UI, згруповані по теках (один компонент = один файл):
  - `layout/` — Header, Footer, FooterLink, MobileMenu, NavLink, BrandMark, LanguageToggle
  - `contact/` — BookingSection, BookButton, MessengerButtons, PhoneList, MapBlock
  - `cards/` — CategoryCard, FeatureCard, PromoCard, ServiceItemCard, OtherCategoryLink, PriceGroup, PriceRow
  - `ui/` — Picture, FadeIn, SectionHeading, GalleryImage
- `src/features/` — сторінкові в'юхи: `home/` (Hero, секції + `HomeView`), `about/AboutView`, `prices/PricesView`, `services/ServiceCategoryView`.
- `src/hooks/` — `useScrolled`.
- `src/lib/` — `i18n.jsx` (`LanguageProvider`, `useLang`, `t`), `utils.js` (`cn`), `images.js` (`img()`), `featureIcons.js`.
- `src/app/` — роутинг (Server Components з `metadata`, рендерять в'юхи):
  - `/` → `HomeView`; `/about` → `AboutView`; `/prices` → `PricesView`
  - `/services/hair|manicure|other` → `<ServiceCategoryView slug=... />` (статичні сторінки, без динамічного `[category]`)
- `tailwind.config.js` → `colors.gold` — **фірмовий колір**. Зміни `gold.*` — оновиться вся гама. Кольори мессенджерів — токени `viber`/`telegram`/`whatsapp`.

## Контент (зашитий у сайт)

- Адреса: Київ, Оболонь, просп. Героїв, 2Д (метро «Почайна»)
- Телефони: 067 688 99 66 (Kyivstar), 095 909 05 68 (Vodafone)
- Месенджери: Viber / Telegram / WhatsApp → +380676889966
- Акції: жіноча стрижка від 350 грн; миття+стрижка+укладка від 420 грн; фарбування+укладка від 690 грн
- Ціни взяті зі старого сайту; послуги без вказаної ціни показані як «за домовленістю».

## Конвенції

- Будь-який текст, видимий користувачу, — двомовний об'єкт `{ uk, ru }` у `src/constants/`, виводиться через `t(value, lang)`. Хардкод текстів у компонентах заборонено.
- Роути — лише через `PAGES`/`CATEGORY_PATH` із `src/constants/pages.js`.
- Іменовані експорти (Next-сторінки — виняток, там `default`). Іконки — `lucide-react`/`react-icons`, не ручні SVG. Картинки — через `Picture` (`next/image`).
- Сторінки/компоненти з мовою чи станом — клієнтські (`"use client"`); сторінки-роути лишаються серверними заради `metadata`. Сторінки послуг статичні (без динамічного `[category]`) — це уникає бага Next dev «missing generateStaticParams» при `output: export`.
- Щоб поставити реальні фото салону: покласти у `public/` і замінити посилання у `IMAGES` (`src/constants/images.js`) або в хелпері `img()` (`src/lib/images.js`).
- `metadataBase` у `src/app/layout.jsx` — заглушка `salon-hit.example`; замінити на реальний домен перед продакшеном.
