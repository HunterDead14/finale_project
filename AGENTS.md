# AGENTS.md

## Проєкт

**N!KO Store** — інтернет-магазин музичних інструментів і студійного обладнання. Це фінальний проєкт з дисципліни «Розробка вебзастосунків на React».

- **Цільовий рівень:** A (91–100 балів). Рівні накопичувальні: E → D → C → B → A.
- **Стек:** Vite 8, React 19, React Router 7, TypeScript 6 (`strict`), TanStack Query 5, Zustand 5, React Hook Form 7, Zod 4, Three.js + React Three Fiber + Drei, Vitest 5 + React Testing Library, Lucide React, CSS.
- **Мова UI:** українська. Валюта — `₴`. Тон — спокійний, впевнений, без окликів і хайпу.
- **Node.js:** 24 LTS, npm 11.
- **Репозиторій:** окремий, не `react-labs`. Деплой — Vercel.

Дизайн — «Stage Noir / N!KO Atelier»: чорний лак, слонова кістка, шампань-латунь, оксблад. Макет згенеровано в Juice, фронтенд реалізовано вручну.

## Поточний стан

Рівень A реалізовано в коді: строгий TypeScript, публічний REST API (`GET /api/products`, `GET /api/product?id=` як Vercel Functions + Vite middleware для dev/preview; `POST https://dummyjson.com/carts/add` для запису), TanStack Query (`useQuery`/`useMutation`/інвалідація), Zustand, Compound Components (`Drawer`), RHF + Zod, `React.memo` на `ProductCard` із вимірюванням Profiler, 11 тестів Vitest + RTL, axe-core 0 порушень.

Vercel-деплой перевірено 17.12.2026: `GET https://store-sandy-nu-43.vercel.app/api/products` повертає 12 товарів, `/api/product?id=3` — товар, `/product/3` відкривається напряму, замовлення створює кошик у DummyJSON і показує success-екран. `vercel.json` містить `includeFiles` для `server` і `src/types`, щоб Vercel Functions могли знайти спільний обробник.

Проєкт реструктуровано: `components/{catalog,checkout,home,layout,product,ui}`, `server/api.ts` + `server/data/products.ts`, `layouts/PageOutlet.tsx`; 6 тестових файлів / 13 тестів, зокрема `src/App.test.tsx` із підміненим API на рівні всього `App`. Коментарі попереднього рев'ю (мок API, layout, компонентний підхід, кастомний компонент, роутер) розібрано в README у розділі «Відповіді на коментарі попереднього рев'ю».

**Ще не закрито вручну:**

1. Скріншот перевірки axe DevTools у README.
2. Дві презентації за темами лекцій.
3. Усний захист і зміна коду наживо.

Не заявляй рівень A захищеним, поки ці пункти не виконані.

## Команди

```bash
npm run dev          # http://localhost:5173 (разом із /api через Vite middleware)
npm run lint         # ESLint (typescript-eslint)
npm run format       # Prettier --write
npm run format:check # Prettier --check
npm run typecheck    # tsc --noEmit
npm run test         # Vitest run
npm run build        # tsc --noEmit && vite build
npm run preview      # перегляд збірки (разом із /api)
```

Після будь-якої зміни коду обов’язково запусти `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test` і `npm run build`. У звіті вкажи результат кожної команди. Не вигадуй перевірки, яких не запускав.

## Структура

- `src/main.tsx` — точка входу: `StrictMode`, `QueryClientProvider`, `BrowserRouter`, стилі.
- `src/App.tsx` — `SplitTransitionProvider` і маршрути (`HomeLayout`, `SiteLayout`, lazy-сторінки, 404); `src/App.test.tsx` — інтеграційний тест із підміненим API.
- `src/pages/` — `HomePage`, `CatalogPage`, `ProductPage`, `CartPage`, `CheckoutPage`, `FavoritesPage`, `AboutPage`, `NotFoundPage` + тести сторінок.
- `src/layouts/` — `HomeLayout`, `SiteLayout`, `PageOutlet` (спільний `Suspense` + `PageTransition` + `Outlet`).
- `src/components/cart/` — `CartLineItem`, `CartSummary`, `CartDrawerItem` (презентаційні частини кошика).
- `src/components/catalog/` — `ActiveFilters`, `CatalogSkeleton`, `FilterRail`, `ProductCard` (memo).
- `src/components/checkout/` — `CheckoutContactSection`, `CheckoutDeliverySection`, `CheckoutField`, `CheckoutOrderSummary`, `CheckoutSteps`, `CheckoutSuccess`.
- `src/components/home/` — hero-секції, `HeroShowcase`, `Hero3DScene`, `CarouselModel`, `HeroPlatform`, `SceneLoadingOverlay`, `ShowcasePanel`, `ShowcaseControls`, `ModelViewerModal`, `ModelViewerScene`, `modelUtils`, `StudioRig`.
- `src/components/layout/` — `Header`, `HeaderSearch`, `Footer`, `CartDrawer`, `MobileMenu`, `CartFlow.test.tsx`.
- `src/components/product/` — `ProductDetails`, `ProductGallery`, `ProductPurchase`, `ProductSpecs`, `RelatedProducts`.
- `src/components/ui/` — `BrandMark`, `Drawer`, `EmptyState`, `ErrorState`, `PageLoader`, `PageTransition`, `QuantityStepper`, `Reveal`, `Select`, `SplitOverlay`, `SplitTransition`, `Toast`.
- `src/store/` — `cartStore`, `favoritesStore`, `uiStore` (Zustand + `persist`, експортовані селектори `selectCartCount`, `selectCartItems`, `selectFavoriteIds`, `selectFavoritesCount`, `selectIsCartOpen`, `selectIsMenuOpen`, `selectToast`), `stores.test.ts`.
- `src/hooks/` — `useProducts`, `useProduct` (обгортки `useQuery`), `useCartDetails`, `useCatalogFilters` (+ чиста логіка в `utils/catalogFilters.ts`), `useCheckout` (RHF + mutation + інвалідація), `useHeroShowcase`, `useSelect`, `useSplitTransitionController`, `useDocumentTitle`, `useScrollToTop`.
- `src/api/` — `http.ts` (типізований `fetch` + `ApiError`), `products.ts`, `orders.ts` (DummyJSON).
- `src/query/queryClient.ts` — `createQueryClient`, `queryKeys`.
- `src/types/` — `catalog.ts`, `order.ts`, `select.ts`, `showcase.ts`.
- `src/schemas/checkoutSchema.ts` — Zod-схема та типи входу/виходу.
- `src/data/showcaseModels.ts` — 3D-моделі hero; `server/data/products.ts` — дані каталогу для серверного обробника.
- `src/test/` — `setup.ts`, `render.tsx`, `fixtures.ts`.
- `server/` — `api.ts` (спільний обробник `/api/*`), `viteApi.ts` (Vite middleware для dev/preview), `data/products.ts`.
- `api/` — Vercel Functions `products.ts` і `product.ts` (Web Standard `fetch`).
- `public/images/`, `public/models/` — локальні фото й GLB.
- `vercel.json` — `includeFiles` для functions + SPA rewrite `/((?!api).*)` → `/index.html`.
- `README.md` — обов’язковий звіт для курсу (містить структуру, потік рендеру, діаграми, відповіді на коментарі рев'ю).

## Дизайн-система

- Токени — тільки в `src/styles/tokens.css`. Не хардкодь кольори у компонентах.
- Основні кольори: `--bg #0A0A0B`, `--ivory #F3EEE4`, `--gold #C9A96E`, `--oxblood #4B1E24`.
- На кремовому фоні золото — лише для волосяних ліній. Текст — `--bg` або `--gold-ink`. Не використовуй `--gold` для дрібного тексту на світлому.
- Шрифти: `Cormorant Garamond` — заголовки й ціни; `Manrope` — UI. Не додавай нові шрифти без причини.
- Радіуси — 0–2px. Тіні — м’які, тільки під 3D-об’єктами.
- Сітка: максимум 1280px, 8px шкала, 12 колонок.
- Не додавай неон, фіолетові градієнти, glassmorphism, мармур, «крипто»-3D та декоративні блоби.
- 3D-контент — це інструменти, а не UI-прикраси. Справжній WebGL є лише в hero; на інших сторінках — фото товарів.
- Hero-карусель має три моделі з `src/data/showcaseModels.ts`: обрана в центрі, інші з боків/позаду. Не додавай модель без запису в цьому файлі.
- Панель hero оновлюється разом із моделлю: brand, category, name, priceLabel, description, specs. Не залишай статичні підписи під 3D.
- Клік по активній моделі або кнопка «Роздивитися в 3D» має відкривати великий перегляд; side-модель — перемикати активну.
- Великий перегляд — нативний `<dialog>`: focus trap, Esc, блокування скролу, кнопка закриття. Усередині — більший canvas, цитата, історія й параметри з `showcaseModels`.
- Стрілки та кнопки моделей — доступні кнопки з `aria-label`/`aria-pressed`; модель обертається OrbitControls, а не свайпом усього слайдера.
- Зображення товарів — локальні файли в `public/images/products/`. Не гарячі посилання на зовнішні URL.
- Частина фото — з Open Icecat, оброблені у 4:5 WebP на темному полотні; Gibson-моделі — локальні рендери Juice. Джерело кожної позиції — у полі `imageSource` (`src/data/products.ts`) і в README. Не змінюй модель або фото без оновлення цих даних.
- Редакційні фото — локальні WebP з Unsplash, з підписом у README/інтерфейсі. Pexels/Unsplash API не викликай у клієнті: їхні ключі не мають потрапляти в бандл.
- 3D-моделі — GLB (glTF 2.0), локальні в `public/models/`; не гарячі посилання. Перед додаванням стискай через `gltf-transform` (1K textures) і перевіряй розмір/орієнтацію.
- Зберігай контрастність: перевіряй axe після змін кольорів або тексту.

### Анімації та 3D

- `PageTransition` перемонтовує сторінку за `pathname` і дає fade + translate + blur. Не перезапускай анімацію на зміну query-параметрів каталогу.
- `Reveal` — поява секцій через `IntersectionObserver` із `--reveal-delay`. Не додавай framer-motion або іншу анімаційну бібліотеку без узгодження.
- 3D-герой — справжній WebGL на React Three Fiber. Моделі й великий перегляд вантажаться окремими lazy-чанками лише на головній.
- Не додавай нові 3D-бібліотеки понад `three`, `@react-three/fiber`, `@react-three/drei` без узгодження. Не переписуй сцену на CSS-імітацію.
- Моделі нормалізуй через `THREE.Box3` (центр, низ, масштаб), а не хардкодь scale. Спільна логіка — `src/components/home/modelUtils.ts`.
- OrbitControls — для огляду активної моделі; у hero обмежуй polar/azimuth і не вмикай zoom. У модальному вікні zoom дозволений.
- Світло — `RoomEnvironment` + PMREM (`StudioRig.tsx`) і звичайні spot/directional/point lights; не тягни зовнішні HDR.
- Завжди лишай fallback: якщо WebGL недоступний — текст/постер, а опис моделі в панелі має бути доступним.
- Поважай `prefers-reduced-motion`: CSS-анімації hero, marquee, reveal, split і page transition мають вимикатися. 3D-модель не рухається сама.
- Не додавай анімацію заради анімації: кожен рух — 400–900ms, `--ease-atelier`, без bounce і scroll-jacking.

## React та архітектура

- Тільки функціональні компоненти й хуки. Жодних класів.
- Дотримуйся Rules of Hooks: хуки — на верхньому рівні, до будь-яких early return.
- Не копіюй похідні значення в state через `useEffect`. Обчислюй під час рендеру або в хуках.
- Списки — зі стабільним `key` з даних, не з індексу.
- Пропси читай деструктуризацією.
- Семантичний HTML: `<button>` для дій, `<a>`/`Link` для навігації, `<label>` для кожного поля, `alt` для змістових зображень.
- Не використовуй `dangerouslySetInnerHTML`.
- Не додавай `eslint-disable` і не вимикай правила. Виправляй причину.
- Не повертай `setState` всередині `useEffect` для синхронізації стану.
- `useDocumentTitle` викликай на кожній сторінці. `useScrollToTop` — у layout.

### Стан і серверні дані

- **Клієнтський стан** — Zustand: кошик, обране, UI (панелі, toast).
- **Серверні дані** — TanStack Query (`['products']`, `['products', 'detail', id]`). Не дублюй їх у Zustand.
- Кошик зберігає `{ id, qty }`, а не повний об’єкт товару. Похідні позиції й суму дає `useCartDetails` (поєднує кошик із кешем товарів).
- Фільтри каталогу — джерело істини в URL (`useSearchParams`). Не переноси їх у Zustand.
- Не створюй новий глобальний store без реальної потреби з різних гілок дерева.
- Не повертай власний `useEffect`-код запитів замість TanStack Query.

### Патерн рівня B

- `src/components/ui/Drawer.tsx` — **Compound Components** на контексті й нативному `<dialog>`.
- Використовується двічі: `CartDrawer` і `MobileMenu`.
- Не замінюй нативний `<dialog>` на div-модалку без focus trap. Не додавай `focus-trap-react` без узгодження.
- Зберігай `aria-labelledby`, Esc, блокування скролу, повернення фокуса й закриття по кліку на backdrop.
- HOC і render props не використовуй як «патерн для оцінки».

### Форми та доступність

- Форма оформлення — React Hook Form + Zod (`src/schemas/checkoutSchema.ts`). Не замінюй на ручну валідацію.
- Зберігай `aria-invalid`, `aria-describedby`, `role="alert"` для помилок, фокус на першій помилці, банер серверної помилки.
- Кожне поле має видимий `<label>`. Placeholder не замінює label.
- Кнопки-іконки — з `aria-label`. Стани — з `aria-pressed` / `aria-expanded`.
- Після змін UI проганяй axe-core (WCAG 2.1 A/AA). Ціль — 0 порушень.
- Основний сценарій має проходити клавіатурою: skip-link, Tab, Enter, Esc.

## API

- Каталог: `GET /api/products`, `GET /api/product?id=:id`. Обробник — `server/api.ts`; у production його викликають Vercel Functions `api/products.ts` і `api/product.ts`, у dev/preview — Vite middleware `server/viteApi.ts`.
- Запис: `POST https://dummyjson.com/carts/add` у `src/api/orders.ts` (публічний DummyJSON, імітація запису).
- `fetch` — лише в `src/api/http.ts`. Не роби `fetch` у компонентах.
- Хуки `useProducts`/`useProduct` — тонкі обгортки `useQuery`, передають `signal` із `queryFn` у `fetch`.
- Мутація форми — `useMutation` у `CheckoutPage`; після успіху `clearCart()` + `invalidateQueries({ queryKey: ['products'] })`.
- Стани loading / error / retry / empty обов’язкові на всіх маршрутах із серверними даними.
- `VITE_API_URL` — необов’язкове перевизначення бази API. Пам’ятай: усі `VITE_*` потрапляють у публічний бандл, секретів там бути не може.
- Не використовуй API лише для читання — сценарій запису має працювати.
- Не додавай MSW або інший мок у production-код; для тестів підміняй модулі API через `vi.mock`.

## TypeScript

- `strict: true`, без `any` (виняток — `expect.any(...)` у тестах). Типи предметної області — в `src/types/`.
- Типізуй пропси, стан, події, відповіді API, форму (вхід/вихід через `z.input`/`z.output`) і 3D-об’єкти.
- `verbatimModuleSyntax`: для типів використовуй `import type`.
- `npm run typecheck` і `npm run build` мають проходити без помилок.

## Мемоізація та Profiler

- `ProductCard` обгорнуто в `React.memo`: не знімай це без нового вимірювання.
- Не додавай мемоізацію заради мемоізації: якщо змінюєш рендер-логіку каталогу, перевір кількість рендерів через `<Profiler>` або React DevTools Profiler і онови числа «до/після» в README.

## Контент

- Усі тексти — українською, без lorem ipsum.
- Ціни — через `formatPrice`, кількість — через `formatModels` / `formatItems`.
- Не додавай нефункціональні контроли. Або реалізуй, або не показуй.
- Назви інструментів і характеристики — реалістичні, без вигаданих брендів.
- Тон: «Тиша. Час обрати свій звук.», «Ця сторінка зійшла зі сцени.» — коротко, спокійно, без «!!».

## Залежності та конфіги

- Не додавай, не видаляй і не оновлюй npm-пакети без узгодження. Поясни, навіщо пакет.
- Не змінюй `eslint.config.js`, `.prettierrc.json`, `vite.config.ts`, `tsconfig.json` і скрипти `package.json`, якщо задача не про них.
- Не запускай `npm audit fix --force`.
- Не додавай CSS-фреймворк або UI-kit без узгодження.
- Не коміть `node_modules`, `dist`, `.env.local`.

## Перевірки

Мінімум перед завершенням задачі:

```bash
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run build
```

Додатково для UI-змін:

- відкрий `http://localhost:5173/` і `http://localhost:5173/catalog`, перевір десктоп + 390px;
- вітальна: 3D-герой, поява секцій, колекції, CTA;
- 3D-карусель і модалка: 3 моделі, стрілки/кнопки, OrbitControls, Esc/кнопка/фон;
- каталог: 12 товарів із `/api/products`, лічильники категорій 6/4/2;
- переходи між сторінками: fade/translate, без блимання й втрати скролу;
- `prefers-reduced-motion`: анімації вимкнені;
- фільтри, пошук, сортування;
- додавання в кошик, зміна кількості, перехід у checkout;
- валідація форми (порожня й валідна), success, інвалідація товарів;
- обране після перезавантаження;
- 404 і невідомий id товару;
- відкриття/закриття кошика й мобільного меню з клавіатури;
- axe-core: 0 порушень (після завершення анімації `PageTransition`);
- консоль браузера: без помилок.

## Git, деплой і README

- Проєкт — окремий репозиторій, не всередині `react-labs`.
- Роби коміт після завершення кожного рівня / логічного етапу.
- Vercel: `vercel.json` уже є; після деплою перевір `/api/products`, `/api/product?id=3` і повний сценарій замовлення, а URL впиши в README.
- `README.md` має містити:
  - що робить застосунок і заявлений рівень;
  - як запустити;
  - адресу на Vercel;
  - дерево компонентів (E) і потік даних (C) у Mermaid;
  - результат axe (C);
  - обґрунтування патерну (B);
  - вимірювання Profiler «до/після» (A);
  - опис API, тестів і TypeScript (A);
  - підсумок за рівнями;
  - використання AI: яким інструментом і для чого.
- Для C/B потрібні дві презентації. Нагадуй про це, якщо людина планує захист.

## Як працювати

1. Прочитай релевантні файли перед редагуванням.
2. Склади список файлів, які зміниш.
3. Змінюй мінімально й не чіпай сусідні рівні та стилі без причини.
4. Після змін — короткий звіт: що змінено, які перевірки запущено, що лишилося.
5. Не вигадуй результати тестів, axe, Lighthouse чи деплою.

## Визначення готовності для A

- [x] E: компоненти, пропси, `useState`/`useEffect`, список з `key`, керована форма, Mermaid-дерево.
- [x] E: `npm run lint` і `npm run format:check` проходять.
- [x] D: маршрути, `:id`, 404, `vercel.json`.
- [x] D: публічний REST API, список + деталі (`/api/products`, `/api/product?id=`).
- [x] D: loading / error + retry / empty.
- [x] D: скасування запитів через `AbortSignal`.
- [x] C: спільний стан (Zustand), власний хук, RHF + Zod + POST, axe 0, Mermaid-потік даних.
- [x] B: Zustand + Compound Components із обґрунтуванням.
- [x] A: TanStack Query (`useQuery`, `useMutation`, інвалідація) замість власних запитів.
- [x] A: мемоізація `ProductCard` із вимірюванням React Profiler «до/після» в README.
- [x] A: тести Vitest + RTL (6 файлів, 13 тестів; форма й асинхронні запити з підміненим API, зокрема на рівні `App`), `npm test` проходить.
- [x] A: TypeScript `strict: true`, без `any`, `tsc --noEmit` без помилок.
- [x] Коментарі рев'ю 14.12.2026: API-мок для тестів на рівні App, `PageOutlet` на рівні layout, реструктуризовані компоненти, кастомний `Select`, роутер.
- [x] Push і перевірка Vercel-деплою з Vercel Functions (`/api/products`, `/api/product?id=3`, замовлення).
- [ ] Скріншот axe DevTools у README.
- [ ] Дві презентації.
- [ ] Усний захист і зміна коду наживо.
