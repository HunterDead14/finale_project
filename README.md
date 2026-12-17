# N!KO Store

Інтернет-магазин музичних інструментів і студійного обладнання. Дизайн — «Stage Noir»: чорний лак, слонова кістка, шампань-латунь і оксблад. Макет згенеровано в Juice, фронтенд реалізовано на React.

- **Деплой (Vercel):** https://store-sandy-nu-43.vercel.app/
- **Репозиторій:** https://github.com/HunterDead14/finale_project

**Заявлений рівень: A (91–100 балів).** Рівні накопичувальні: виконано вимоги E → D → C → B → A. На рівні A застосунок переведено на строгий TypeScript, TanStack Query, публічний REST API, мемоізацію з вимірюванням у React Profiler і тести Vitest + React Testing Library.

## Що вміє застосунок

- Вітальна сторінка: банер із Telecaster, секції «Про магазин», «Фічі» з 3D-вітриною, колекції, ательє й фінальний CTA. Хедера на головній немає — він з'являється лише на внутрішніх сторінках.
- 3D-карусель: електрична гітара, колісна ліра та синтезатор Yamaha. Обрана модель по центру, інші — з боків/позаду; стрілки й кнопки змінюють вибір, а панель показує назву, опис і параметри. Модель можна обертати мишею/пальцем (OrbitControls), а кнопка «Роздивитися в 3D» відкриває великий перегляд у нативному `<dialog>`.
- Каталог із 12 інструментів із REST API: пошук, фільтри за категорією, брендом, ціною й наявністю, сортування. Стан фільтрів живе в URL.
- Картка інструменту з характеристиками, кількістю, обраним і додаванням у кошик.
- Кошик у двох виглядах: висувна панель і окрема сторінка; дані товарів підтягуються з кешу TanStack Query.
- **N!KO Club — програма лояльності:** 5% кешбеку бонусами після кожного замовлення, списання до 30% суми наступного замовлення, баланс бонусів у шапці, футері, мобільному меню та на сторінці `/loyalty`. Баланс зберігається в `localStorage` (Zustand `persist`).
- Оформлення замовлення: React Hook Form + Zod, валідація, POST-запит на запис, помилка сервера, success-екран. На сторінці оформлення можна застосувати бонуси; після успішного замовлення кошик очищається, бонуси списуються/нараховуються, а кеш товарів інвалідується.
- Обране з збереженням у `localStorage`.
- Адаптивна навігація, мобільне меню, 404, сторінка ательє.
- Доступність: skip-link, нативний `<dialog>` з focus trap, `aria-invalid`, `aria-describedby`, `aria-live`, клавіатурний сценарій.
- Стани завантаження (скелетон каталогу, `PageLoader`), помилки з кнопкою повтору (`ErrorState`) і порожнього результату (`EmptyState`) на всіх маршрутах, де є серверні дані.

## Стек

- Vite 8, React 19, React Router 7
- **TypeScript 6** (`strict: true`, `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`, без `any`)
- **TanStack Query 5** — серверні дані, кеш, мутація замовлення, інвалідація
- Zustand 5 — клієнтський стан (кошик, обране, лояльність, UI)
- React Hook Form 7 + Zod 4 + `@hookform/resolvers`
- Three.js 0.187 + React Three Fiber 9 + Drei 10
- CSS із дизайн-токенами, Cormorant Garamond + Manrope
- **Vitest 5 + React Testing Library + jest-dom + user-event** (jsdom)
- ESLint 10 + `typescript-eslint` + Prettier 3
- Lucide React для іконок

## Запуск

Потрібен Node.js 24 LTS.

```bash
npm install
npm run dev
```

Скрипти:

```bash
npm run lint         # ESLint (TypeScript + React Hooks + Fast Refresh)
npm run format       # Prettier --write
npm run format:check # Prettier --check
npm run typecheck    # tsc --noEmit
npm run test         # Vitest (6 файлів, 16 тестів)
npm run test:watch   # Vitest у watch-режимі
npm run build        # tsc --noEmit && vite build
npm run preview      # перегляд production-збірки (разом із /api)
```

`.env.example` описує необов'язкову змінну `VITE_API_URL` (базовий URL API каталогу). За замовчуванням використовується `/api`. Секретів у змінних немає: усе, що потрапляє у `VITE_*`, бачить користувач.

## Маршрути

| Маршрут        | Що показує                                  |
| -------------- | ------------------------------------------- |
| `/`            | вітальна сторінка N!KO Store                |
| `/catalog`     | каталог, фільтри й пошук у query-параметрах |
| `/product/:id` | сторінка інструменту (id із параметра URL)  |
| `/cart`        | кошик                                       |
| `/checkout`    | форма оформлення                            |
| `/loyalty`     | N!KO Club: баланс бонусів і правила кешбеку |
| `/favorites`   | обране                                      |
| `/about`       | ательє                                      |
| `*`            | 404                                         |

## Структура проєкту

```text
api/                         Vercel Functions (Web Standard fetch): products.ts, product.ts
server/                      спільний обробник REST API для Vercel і Vite middleware
  api.ts                     GET /api/products, GET /api/product?id=
  viteApi.ts                 Vite-плагін для dev/preview (той самий обробник)
  data/products.ts           дані каталогу (використовує лише сервер)
src/
  api/                       http.ts (fetch + ApiError), products.ts, orders.ts
  components/
    catalog/                 ActiveFilters, CatalogSkeleton, FilterRail, ProductCard
    checkout/                CheckoutContactSection, CheckoutDeliverySection, CheckoutField,
                             CheckoutOrderSummary, CheckoutSteps, CheckoutSuccess
    home/                    Hero3DScene, HeroShowcase, Home* секції, ModelViewer*, StudioRig
    layout/                  Header, HeaderSearch, Footer, CartDrawer, MobileMenu, CartFlow.test.tsx
    product/                 ProductDetails, ProductGallery, ProductPurchase, ProductSpecs, RelatedProducts
    ui/                      BrandMark, Drawer, EmptyState, ErrorState, PageLoader, PageTransition,
                             QuantityStepper, Reveal, Select, SplitTransition, Toast
  context/                   SplitTransitionContext.ts
  data/showcaseModels.ts     три 3D-моделі hero (клієнтські дані)
  hooks/                     useProducts, useProduct, useCartDetails, useCatalogFilters,
                             useDocumentTitle, useScrollToTop
  layouts/                   HomeLayout, SiteLayout, PageOutlet
  pages/                     сторінки + тести сторінок
  query/queryClient.ts       createQueryClient, queryKeys
  schemas/checkoutSchema.ts  Zod-схема та типи входу/виходу форми
  store/                     cartStore, favoritesStore, loyaltyStore, uiStore, stores.test.ts
  styles/                    tokens.css, layout.css, catalog.css, drawer.css, pages.css,
                             home.css, split.css, states.css
  test/                      setup.ts, render.tsx, fixtures.ts
  types/                     catalog.ts, order.ts, showcase.ts
  utils/                     format.ts, motion.ts
  App.tsx, App.test.tsx      маршрути, layout-и, інтеграційний тест із підміненим API
  main.tsx                   точка входу: QueryClientProvider + BrowserRouter + StrictMode
  vite-env.d.ts
public/                      локальні фото, 3D-моделі, favicon, robots.txt
vercel.json                  includeFiles для functions + SPA rewrite, що не зачіпає /api
```

### Потік рендеру (return) і layout-и

1. `main.tsx` створює `QueryClient`, монтує `<StrictMode><QueryClientProvider><BrowserRouter><App /></BrowserRouter></QueryClientProvider></StrictMode>` у `#root`.
2. `App.tsx` повертає `<SplitTransitionProvider><Routes>…</Routes></SplitTransitionProvider>`: маршрут `/` живе в `HomeLayout`, решта — у `SiteLayout`.
3. `HomeLayout` повертає лише `<div className="app"><main id="main-content"><PageOutlet fallbackLabel="Готуємо сцену…" /></main></div>` — без хедера й футера.
4. `SiteLayout` повертає skip-link, `Header`, `<main>` із `PageOutlet`, `Footer`, `CartDrawer`, `MobileMenu`, `Toast`; `useScrollToTop()` викликається в обох layout-ах, а `closePanels` закриває панелі при виході з layout-у.
5. `PageOutlet` (`src/layouts/PageOutlet.tsx`) — спільний вихід layout-маршруту: `<Suspense fallback={<PageLoader/>}><PageTransition><Outlet /></PageTransition></Suspense>`. Він прибирає дублювання між layout-ами й тримає lazy-завантаження сторінок на рівні layout-у.
6. Кожна сторінка повертає семантичний контейнер (`div.page-shell` / `div.catalog-shell` / `div.checkout-page`) із заголовком `h1` та секціями-компонентами; великі сторінки розбиті на feature-компоненти (`components/home`, `components/product`, `components/checkout`, `components/catalog`), а повторювані UI-стани й контроли — на `components/ui`. `PageTransition` перемонтовує сторінку за `pathname`, тому переходи мають fade/translate, а зміна query-параметрів каталогу анімацію не перезапускає.

## Публічний REST API та робота з даними

### Ендпоінти

| Метод | URL                               | Призначення                                                                   | Де реалізовано                      |
| ----- | --------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------- |
| GET   | `/api/products`                   | список інструментів, категорії, бренди, лічильники                            | Vercel Function `api/products.ts`   |
| GET   | `/api/product?id=:id`             | один інструмент за `id`; 404, якщо не знайдено                                | Vercel Function `api/product.ts`    |
| POST  | `https://dummyjson.com/carts/add` | створення замовлення (імітація запису: DummyJSON повертає кошик, не зберігає) | `src/api/orders.ts` (публічний API) |

- Ключів API немає: обидва API публічні та працюють із браузера. DummyJSON підтримує CORS.
- **Каталог** віддають власні Vercel Functions зі спільним обробником `server/api.ts` і даними `server/data/products.ts`. Для локальної розробки й `npm run preview` той самий обробник підключено як Vite middleware (`server/viteApi.ts`, плагін `nikoApiPlugin` у `vite.config.ts`), тому `npm run dev` робить справжні `fetch`-запити на `/api/*` без MSW.
- `vercel.json` містить `includeFiles` (`server`, `src/types`), щоб Vercel Functions бачили спільний обробник, і rewrite для SPA (`/((?!api).*)` → `/index.html`), який не перехоплює `/api/*` — прямі посилання на `/product/3` чи `/loyalty` після оновлення не дають 404.
- **Запис** іде в публічний DummyJSON `POST /carts/add` (імітація, дозволена умовою для теми «Інтернет-магазин»). Сервер повертає створений кошик; після успіху застосунок сам очищає кошик, списує/нараховує бонуси й інвалідує кеш товарів. Після перезавантаження сторінки каталог знову показує початкові дані — це очікувано для імітованого запису.
- Production перевірено 17.12.2026: `GET https://store-sandy-nu-43.vercel.app/api/products` повертає 12 товарів, `GET /api/product?id=3` — Neumann U87 Ai, `/product/3` відкривається напряму, а повний сценарій замовлення з сайту створює кошик у DummyJSON (`N!KO-0209`) і показує success-екран.
- Щоб перевірити стан помилки API вручну, запустіть dev-сервер із недоступним `VITE_API_URL` (наприклад, `VITE_API_URL=https://invalid.example`) або вимкніть мережу: каталог і сторінка товару покажуть `ErrorState` з кнопкою «Спробувати ще раз». Стани loading / error / empty також покриті тестами з підміненим API.

### TanStack Query (рівень A)

- `src/query/queryClient.ts` — `QueryClient` (staleTime 60 с, retry 1, без refetch на фокус) і фабрика ключів: `['products']`, `['products', 'detail', id]`.
- `src/hooks/useProducts.ts` і `src/hooks/useProduct.ts` — тонкі обгортки над `useQuery`. Вони передають `signal` із `queryFn` у `fetch`, тому під час швидкої навігації або зміни id попередні запити скасовуються, а застарілі дані не показуються. Публічний інтерфейс хуків (`status`, `data`/`product`, `error`, `retry`) збережено для компонентів.
- `src/hooks/useCartDetails.ts` — власний хук, який поєднує клієнтський кошик Zustand (`{ id, qty }`) із серверними товарами з кешу `['products']` через `useMemo`; його читають `CartDrawer`, `CartPage`, `CheckoutPage` (а `Header` рахує кількість примітивним селектором).
- `CheckoutPage` використовує `useMutation`: `mutationFn` викликає `createOrder` (`src/api/orders.ts`), `onSuccess` очищає кошик, оновлює бонуси N!KO, показує success-екран і викликає `queryClient.invalidateQueries({ queryKey: ['products'] })` — активні запити каталогу/деталей перезапитуються, а закешовані деталі стають stale.
- `src/api/http.ts` — спільний типізований `fetch`-клієнт із `AbortSignal`, `ApiError` і необов'язковим `baseUrl`; `src/api/products.ts` і `src/api/orders.ts` — окремі модулі API, у компонентах `fetch` немає.

## Дерево компонентів

```mermaid
flowchart TD
  App --> SplitTransitionProvider
  SplitTransitionProvider --> Routes
  SplitTransitionProvider --> SplitTransition
  Routes --> HomeLayout
  Routes --> SiteLayout

  HomeLayout --> PageOutletHome["PageOutlet"]
  PageOutletHome --> PageLoaderHome["PageLoader / PageTransition"]
  PageOutletHome --> HomePage

  SiteLayout --> Header
  SiteLayout --> PageOutletSite["PageOutlet"]
  PageOutletSite --> PageLoaderSite["PageLoader / PageTransition"]
  SiteLayout --> Footer
  SiteLayout --> CartDrawer
  SiteLayout --> MobileMenu
  SiteLayout --> Toast

  PageOutletSite --> CatalogPage
  PageOutletSite --> ProductPage
  PageOutletSite --> CartPage
  PageOutletSite --> CheckoutPage
  PageOutletSite --> LoyaltyPage
  PageOutletSite --> FavoritesPage
  PageOutletSite --> AboutPage
  PageOutletSite --> NotFoundPage

  HomePage --> HomeHero
  HomePage --> HomeBrandMarquee
  HomePage --> HomeAbout
  HomePage --> HomeFeatures
  HomePage --> HomeCollections
  HomePage --> HomeAtelier
  HomePage --> HomeFinalCta
  HomePage --> HomeFooter

  HomeAbout --> Reveal
  HomeFeatures --> Reveal
  HomeFeatures --> HeroShowcase
  HomeCollections --> Reveal
  HomeCollections --> SplitLink
  HomeAtelier --> Reveal
  HomeFinalCta --> Reveal
  HomeFinalCta --> SplitLink
  HeroShowcase --> Hero3DScene
  HeroShowcase --> ModelViewerModal
  Hero3DScene --> OrbitControls
  ModelViewerModal --> ModelViewerScene

  CatalogPage --> CatalogSkeleton
  CatalogPage --> ErrorState
  CatalogPage --> EmptyState
  CatalogPage --> Select
  CatalogPage --> FilterRail
  CatalogPage --> ActiveFilters
  CatalogPage --> ProductCard
  ProductPage --> PageLoader
  ProductPage --> ErrorState
  ProductPage --> NotFoundPage
  ProductPage --> ProductDetails
  ProductDetails --> ProductGallery
  ProductDetails --> ProductPurchase
  ProductDetails --> ProductSpecs
  ProductDetails --> RelatedProducts
  ProductPurchase --> QuantityStepper
  RelatedProducts --> ProductCard

  CheckoutPage --> CheckoutSteps
  CheckoutPage --> FormProvider
  CheckoutPage --> CheckoutOrderSummary
  CheckoutPage --> CheckoutSuccess
  CheckoutPage --> PageLoader
  CheckoutPage --> ErrorState
  CheckoutPage --> EmptyState
  FormProvider --> CheckoutContactSection
  FormProvider --> CheckoutDeliverySection
  CheckoutContactSection --> CheckoutField
  CheckoutDeliverySection --> CheckoutField

  LoyaltyPage --> Link["Link до /catalog, /cart"]
  CartPage --> EmptyState
  CartPage --> ErrorState
  CartPage --> PageLoader
  FavoritesPage --> EmptyState
  FavoritesPage --> ErrorState
  FavoritesPage --> PageLoader
  FavoritesPage --> ProductCard

  Header --> BrandMark
  Header --> HeaderSearch
  Footer --> BrandMark
  CartDrawer --> Drawer
  CartDrawer --> ErrorState
  MobileMenu --> Drawer
  Drawer --> DrawerParts["Drawer.Header / Title / Close / Body / Footer"]
```

## Потік даних

```mermaid
flowchart TD
  QueryCache[("TanStack Query cache<br/>['products'] та ['products','detail',id]")]
  ProductsHook[("useProducts / useProduct")]
  ProductsApi[("src/api/products.ts")]
  Http[("src/api/http.ts<br/>fetch + AbortSignal + ApiError")]
  VercelApi[("Vercel Functions<br/>api/products.ts, api/product.ts<br/>server/api.ts")]
  DevApi[("Vite middleware<br/>server/viteApi.ts (dev/preview)")]
  ProductsData[("server/data/products.ts")]
  OrdersApi[("src/api/orders.ts")]
  DummyJson[("DummyJSON<br/>POST /carts/add")]
  CartStore[("Zustand cartStore<br/>items: {id, qty} + persist")]
  FavStore[("Zustand favoritesStore<br/>ids + persist")]
  LoyaltyStore[("Zustand loyaltyStore<br/>balance, totalEarned + persist")]
  UiStore[("Zustand uiStore<br/>isCartOpen, isMenuOpen, toast")]
  CartDetails[("useCartDetails<br/>useMemo")]

  ProductsHook <-- "queryKey, signal" --> QueryCache
  ProductsHook -- "queryFn({ signal })" --> ProductsApi
  ProductsApi --> Http
  Http -- "/api/*" --> VercelApi
  Http -. "dev / preview" .-> DevApi
  VercelApi --> ProductsData
  DevApi --> ProductsData

  CatalogPage --> ProductsHook
  ProductPage --> ProductsHook
  FavoritesPage --> ProductsHook
  HomeAbout --> ProductsHook
  HomeCollections --> ProductsHook

  CartDetails --> ProductsHook
  CartDetails --> CartStore
  CartDetails --> CartDrawer
  CartDetails --> CartPage
  CartDetails --> CheckoutPage

  CheckoutPage -- "useMutation: createOrder(payload)" --> OrdersApi
  OrdersApi --> Http
  Http -- "https://dummyjson.com/carts/add" --> DummyJson
  CheckoutPage -- "onSuccess: clearCart()" --> CartStore
  CheckoutPage -- "onSuccess: spendBonus / addBonus" --> LoyaltyStore
  CheckoutPage -- "onSuccess: invalidateQueries(['products'])" --> QueryCache

  CartStore -- "totalQty (селектор)" --> Header
  CartStore --> CartDrawer
  CartStore --> CartPage
  CartStore --> CheckoutPage
  FavStore --> Header
  FavStore --> ProductCard
  FavStore --> FavoritesPage
  LoyaltyStore -- "balance" --> Header
  LoyaltyStore -- "balance, totalEarned" --> LoyaltyPage
  LoyaltyStore -- "balance, maxBonus" --> CheckoutPage
  UiStore --> Header
  UiStore --> CartDrawer
  UiStore --> MobileMenu
  UiStore --> Toast

  CatalogPage -- "props: product" --> ProductCard
  CatalogPage -- "props: filters, meta" --> FilterRail
  ProductPage -- "props: product, related" --> ProductDetails
```

## Патерн проєктування (рівень B)

Обрано **Compound Components** для `Drawer` (`src/components/ui/Drawer.tsx`): `Drawer.Header`, `Drawer.Title`, `Drawer.Body`, `Drawer.Footer`, `Drawer.Close` спілкуються з коренем через контекст (`DrawerContext`), а корінь керує нативним `<dialog>`.

Патерн використано двічі: для кошика (`CartDrawer`) і мобільного меню (`MobileMenu`). Це реальна проблема, а не демонстрація:

- обом панелям потрібні однакові a11y-механіки: focus trap, Esc, блокування скролу, повернення фокуса;
- вміст панелей різний, тому монолітний `CartDrawer({ isOpen, onClose })` довелося б дублювати або роздувати пропсами;
- нативний `<dialog>` дає focus trap та інертність фону без сторонніх бібліотек.

Простий підхід із пропсами був би коротшим лише для однієї панелі. З двома панелями compound дає менше дублювання й стабільну доступність. Типізація збережена: `Drawer` має інтерфейс `DrawerComponent` зі статичними підкомпонентами.

## Мемоізація та React Profiler (рівень A)

### Знайдена проблема

На сторінці каталогу кожне натискання клавіші в полі пошуку змінює query-параметр `q`, тому `CatalogPage` перерендерюється, а разом із нею — усі видимі `ProductCard`. При цьому об'єкти товарів із кешу TanStack Query не змінюються: після фільтрації в списку залишаються ті самі референції `product`. Зайві повторні рендери карток і були проблемою.

### Як вимірювано

- Тимчасова обгортка `<Profiler id="ProductGrid" onRender={...}>` навколо `.product-grid` у `CatalogPage` + лічильник викликів рендеру всередині `ProductCard`.
- Dev-збірка React 19.3.1 зі `StrictMode` (тому в dev кожен рендер виконується двічі), Chromium, viewport 800 px, `npm run dev`.
- Сценарій: відкрити `/catalog`, дочекатися 12 карток, обнулити лічильники, послідовно ввести `fender` (6 символів → 6 commit'ів), у полі пошуку каталогу залишається 4 картки Fender.
- Інструментування після вимірювання прибрано; у коді залишився лише `React.memo`.

| Показник                                             | До (`React.memo`)              | Після (`React.memo` на `ProductCard`) |
| ---------------------------------------------------- | ------------------------------ | ------------------------------------- |
| `actualDuration` commit'ів, мс                       | 5.5, 3.3, 4.2, 3.9, 5.2, 5.3   | 0.7, 0.7, 0.5, 0.6, 0.6, 0.5          |
| Сумарний `actualDuration` за 6 commit'ів, мс         | 27.4                           | 3.6                                   |
| Середній `actualDuration` на натискання, мс          | 4.57                           | 0.60                                  |
| Виклики рендеру `ProductCard` за сценарій            | 48 (24 × 2 через `StrictMode`) | 0                                     |
| Карток у DOM після фільтра                           | 4                              | 4                                     |
| `baseDuration` останнього commit'а (теоретичний), мс | 5.3                            | 5.9                                   |

### Що виправлено

- `ProductCard` обгорнуто в `React.memo` (`src/components/catalog/ProductCard.tsx`): картка перемальовується лише тоді, коли змінився її проп `product`. Під час пошуку/фільтрації об'єкти з кешу зберігають референції, тому 4 картки, що залишилися в списку, не рендеряться повторно (лише 8 зайвих розмонтовуються).
- Додатково `Header` читає кількість товарів у кошику примітивним селектором Zustand (`state.items.reduce(...)`) замість `useCartDetails`, тому шапка не залежить від запиту товарів і не перерендерюється разом із ним.

`baseDuration` після фіксу лишається високим, бо це теоретична вартість повного рендеру піддерева без мемоізації; фактичний `actualDuration` впав у ~7.6 раза, а рендери карток — до нуля.

## Тести (рівень A)

Vitest 5 + React Testing Library + `@testing-library/jest-dom` + `@testing-library/user-event`, середовище jsdom. Конфігурація — у `vite.config.ts` (`test`), setup — `src/test/setup.ts`, хелпер рендеру з `QueryClientProvider` + `MemoryRouter` — `src/test/render.tsx`, фікстури — `src/test/fixtures.ts`. API підмінюється через `vi.mock('../api/products')` і `vi.mock('../api/orders')`; в інтеграційному тесті `src/App.test.tsx` підміна підключена на рівні всього `App`.

`npm test` — **6 файлів, 16 тестів, усі проходять**:

| Файл                                      | Що перевіряє                                                                                                                                                                                                                                        |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/App.test.tsx`                        | роутер і layout-и на рівні App із підміненим API: `/catalog` → клік по товару → `/product/:id`; маршрут `/loyalty`; 404 для невідомого шляху                                                                                                        |
| `src/pages/CatalogPage.test.tsx`          | стан завантаження → список із підміненого API; помилка з кнопкою повтору й повторний запит; порожній результат фільтра й скидання фільтрів                                                                                                          |
| `src/pages/ProductPage.test.tsx`          | завантаження товару за `:id` із маршруту, передавання `AbortSignal` в API; 404 → `NotFoundPage`, якщо API повернув `null`                                                                                                                           |
| `src/pages/CheckoutPage.test.tsx`         | валідація Zod з `aria-invalid`/`aria-describedby`; успішна мутація: payload, success, очищення кошика, нарахування бонусів, `invalidateQueries(['products'])`; списання бонусів (до 30%) і кешбек на сплачену суму; помилка сервера не очищає кошик |
| `src/components/layout/CartFlow.test.tsx` | спільний стан Zustand: лічильник у `Header`, баланс бонусів у шапці й вміст `CartDrawer`; відкриття/закриття compound-панелі `Drawer`                                                                                                               |
| `src/store/stores.test.ts`                | `cartStore` (додавання, сумування кількості, видалення, очищення), `favoritesStore` (перемикання, очищення), `loyaltyStore` (кешбек, ліміт 30%, нарахування/списання)                                                                               |

## TypeScript (рівень A)

- `tsconfig.json`: `strict: true`, `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`, `verbatimModuleSyntax`, `jsx: react-jsx`, `moduleResolution: bundler`; у `include` — `src`, `server`, `api`, `vite.config.ts`.
- Типи предметної області — `src/types/catalog.ts` (`Product`, `ProductSpec`, `ProductsResponse`), `src/types/order.ts` (`OrderPayload`, `OrderResponse`, `DeliveryMethod`), `src/types/showcase.ts`.
- Типізовано пропси всіх компонентів, стан Zustand (`create<CartState>()(...)`, `create<LoyaltyState>()(...)`), відповіді API (`apiRequest<T>`), вхід/вихід форми (`CheckoutFormInput` / `CheckoutFormOutput` через `z.input`/`z.output`), події, R3F-сцену (`THREE.Object3D`, `THREE.Mesh`, `THREE.Group`).
- `any` у коді немає (лише `expect.any(AbortSignal)` у тесті). `npm run typecheck` і `npm run build` (`tsc --noEmit && vite build`) проходять без помилок.
- ESLint налаштовано на `**/*.{ts,tsx}` через `typescript-eslint`, правила React Hooks і Fast Refresh збережені; `@typescript-eslint/no-explicit-any` входить у recommended-конфіг.

## Доступність (рівень C)

Перевірено **axe-core 4.10.2** (рушій axe DevTools) із тегами WCAG 2.1 A/AA (17.12.2026, локальний dev, після завершення анімації `PageTransition`):

| Екран                                    | Порушення |
| ---------------------------------------- | --------- |
| `/` (вітальна)                           | 0         |
| `/catalog` (у т.ч. відкритий Select)     | 0         |
| `/product/1`                             | 0         |
| `/cart` (порожній)                       | 0         |
| `/checkout` (порожній)                   | 0         |
| `/checkout` (з товаром і блоком бонусів) | 0         |
| `/loyalty`                               | 0         |
| `/favorites`                             | 0         |
| `/about`                                 | 0         |
| `/nope` (404)                            | 0         |
| відкритий кошик (`CartDrawer`)           | 0         |
| відкрите мобільне меню                   | 0         |

Примітка: під час самої анімації входу сторінки (`opacity` у `PageTransition`) axe може тимчасово фіксувати `color-contrast`; після завершення анімації порушень немає. Перед захистом треба окремо прогнати розширення axe DevTools у Chrome на задеплоєному сайті й додати скріншот у README — це вимога курсу.

Основний сценарій проходить клавіатурою: skip-link, Tab/Shift+Tab, Enter у формі, Esc у `<dialog>` (кошик, мобільне меню, 3D-огляд). Помилки форми мають `role="alert"`, `aria-invalid`, `aria-describedby`; після невдалої валідації фокус ставиться на перше поле з помилкою.

## Кастомний компонент і роутер

- **Кастомний компонент:** `src/components/ui/Select.tsx` — доступний select-only combobox за ARIA APG (клавіатура ↑ ↓ Home End Enter Esc, `aria-activedescendant`, закриття по кліку поза меню) для сортування каталогу. Другий приклад — compound `Drawer` на нативному `<dialog>`.
- **Роутер:** React Router 7; вкладені layout-маршрути `HomeLayout`/`SiteLayout`, lazy-сторінки, динамічний `/product/:id`, новий `/loyalty`, 404 `*`. Навігаційні посилання — `Link`/`NavLink`, переходи між головною та каталогом — через `SplitLink` із `SplitTransitionProvider`.

## Відповіді на коментарі попереднього рев'ю (14.12.2026)

| Коментар                                              | Що зроблено в поточній версії                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| «Мок апі має бути в App» / «Замокати апі»             | Рантайм тепер працює з реальним публічним REST API (Vercel Functions `/api/*` + DummyJSON для запису), тому MSW у `App` більше не потрібен. Для тестів API підмінюється через `vi.mock`: у `src/App.test.tsx` підміна підключена на рівні всього `App` (роутер + layout-и + сторінки), а сторінкові тести підміняють модулі API. Якщо викладач наполягатиме на MSW у рантаймі, його можна повернути як окремий dev-режим, не змінюючи production-API. |
| «Функцію перенести на рівень layout»                  | `useScrollToTop()` викликається в `HomeLayout` і `SiteLayout`; спільний рендер lazy-сторінки (`Suspense` + `PageTransition` + `Outlet`) винесено в `PageOutlet` (`src/layouts/PageOutlet.tsx`) і використовується обома layout-ами замість дублювання.                                                                                                                                                                                                |
| «Порозібратися з перенесенням HomeLayout-компонентів» | `HomeLayout` містить лише `<main>` і `PageOutlet`; секції головної — у `components/home/`, layout-компоненти — у `components/layout/`, спільні UI-компоненти — у `components/ui/`, feature-компоненти — у `components/catalog`, `components/product`, `components/checkout`.                                                                                                                                                                          |
| «Проаналізувати return та флоудіаграму»               | Додано розділ «Структура проєкту» з описом ланцюжка `return` від `main.tsx` до сторінок і секцій; Mermaid-діаграми дерева компонентів і потоку даних оновлено під фактичний код (включно з `PageOutlet`, `loyaltyStore`, новими шляхами після реструктуризації).                                                                                                                                                                                      |
| «Проаналізувати / реалізувати компонентний підхід»    | Великі сторінки розбиті на feature-компоненти; повторювані стани й контроли — в `components/ui`; `PageOutlet` прибирає дублювання layout-ів; `Drawer` — Compound Components; `ProductCard` — `React.memo`.                                                                                                                                                                                                                                            |
| «Лояльність добавити»                                 | Реалізовано **N!KO Club**: `loyaltyStore` (Zustand + `persist`), 5% кешбеку після замовлення, списання до 30% кошика на checkout, сторінка `/loyalty`, баланс у шапці/футері/мобільному меню, повідомлення на success-екрані, тести.                                                                                                                                                                                                                  |
| «Layout у App та main»                                | `main.tsx` монтує застосунок із провайдерами (`StrictMode`, `QueryClientProvider`, `BrowserRouter`); `App.tsx` оголошує `Routes` і прив'язує `HomeLayout`/`SiteLayout`; самі layout-и — в `src/layouts/`.                                                                                                                                                                                                                                             |
| «Кастомний компонент»                                 | `Select` (ARIA combobox) і compound `Drawer` на `<dialog>`; обидва використовуються в реальних сценаріях (сортування каталогу, кошик, мобільне меню).                                                                                                                                                                                                                                                                                                 |
| «Роутер»                                              | React Router 7: вкладені layout-маршрути, lazy-сторінки, `:id`, `/loyalty`, 404.                                                                                                                                                                                                                                                                                                                                                                      |

## Анімації та 3D

- `PageTransition` перемонтовує сторінку за `pathname` і дає м'який вхід: opacity + translateY + короткий blur. Зміна query-параметрів на каталозі не перезапускає анімацію.
- `Reveal` — поява секцій через `IntersectionObserver` із затримками; без бібліотек.
- Герой — справжня WebGL-сцена на React Three Fiber: три GLB-моделі, камера, світло, контактні тіні й OrbitControls.
- Обрана модель стоїть у центрі, дві інші — з боків/позаду, з меншим масштабом і прозорістю. Стрілки та кнопки внизу перемикають модель; панель ліворуч оновлює бренд, категорію, назву, опис і параметри.
- Клік по активній моделі або кнопка «Роздивитися в 3D» відкриває великий перегляд у нативному `<dialog>`: більший canvas, OrbitControls, опис, цитата й історія моделі. Закриття — кнопка, Esc або клік по фону.
- Освітлення — `RoomEnvironment` + spot/directional/point lights; без зовнішніх HDR-файлів. Фон — темна сцена з м’яким світловим колом і латунними кільцями.
- `Hero3DScene` і `ModelViewerModal` вантажаться окремими lazy-чанками лише на головній; GLB попередньо завантажуються, поки показується стан «Завантажуємо 3D».
- Якщо WebGL недоступний, показується текстовий fallback, а опис моделі залишається доступним у панелі.
- `prefers-reduced-motion` вимикає CSS-анімації hero, marquee, reveal і split-transition; 3D-модель рухається лише з ініціативи користувача.

## 3D-моделі

- `public/models/electric-guitar.glb` — Jackson Soloist SL2Q, ~1,1 МБ;
- `public/models/hurdy-gurdy.glb` — колісна ліра, ~952 КБ;
- `public/models/yamaha-synth.glb` — синтезатор Yamaha, ~634 КБ.

Моделі надав автор проєкту у форматі **GLB (glTF 2.0)**. Перед підключенням їх оптимізовано через `gltf-transform`: текстури 4K стиснуто до 1K WebP, зайві дані прибрано, геометрію не спрощували. Масштаб, центр і нижню точку кожної моделі нормалізує `prepareModel` через `THREE.Box3`, тому різні одиниці експорту не ламають сцену.

Опис, назви, цитата й історія моделей — у `src/data/showcaseModels.ts` (тип `ShowcaseModel`). Джерело та ліцензію моделей потрібно зафіксувати в README перед публікацією; зараз вони позначені як надані автором проєкту.

## Зображення, Open Icecat і Unsplash

Частину товарних зображень узято з **Open Icecat** (Icecat Open Catalog):

| Товар                                      | Icecat product ID | Локальний файл             |
| ------------------------------------------ | ----------------- | -------------------------- |
| Fender Vintera III Early '60s Stratocaster | 146791507         | `fender-vintera.webp`      |
| Fender Vintera III Late '60s Stratocaster  | 150316244         | `fender-vintera-late.webp` |
| Fender Player Stratocaster                 | 60147329          | `fender-player.webp`       |
| Fender Squier Sonic Stratocaster HT H      | 146791498         | `squier-sonic.webp`        |
| Neumann U87 Ai                             | 118189530         | `neumann-u87.webp`         |
| Roland RD-2000                             | 39204311          | `roland-rd-2000.webp`      |
| Roland RD-88                               | 109029842         | `roland-rd-88.webp`        |
| Yamaha P-125                               | 80480367          | `yamaha-p-125.webp`        |
| Yamaha P-145                               | 113081178         | `yamaha-p-145.webp`        |
| Yamaha HS8                                 | 24881157          | `yamaha-hs8.webp`          |

Зображення завантажено через публічний image endpoint Icecat, оброблено локально (видалено білий фон, обрізано, зібрано на темному 4:5 полотні з м'якою тінню) і збережено як WebP у `public/images/products/`. Гарячих посилань на Icecat у застосунку немає.

Gibson Les Paul Standard і Gibson ES-335 залишені з локальними 3D-рендерами Juice: в Open Icecat немає відповідних гітар Gibson. Це зафіксовано в полі `imageSource` у `server/data/products.ts`.

Редакційні фото для секцій «Ательє» та «Про N!KO» взяті з **Unsplash** і збережені локально:

| Використання  | Unsplash photo ID            | Локальний файл                         |
| ------------- | ---------------------------- | -------------------------------------- |
| Гра на гітарі | `1525201548942-d8732f6617a0` | `images/editorial/atelier-hands.webp`  |
| Студія        | `1511379938547-c1f69419868d` | `images/editorial/atelier-studio.webp` |

Ключі Pexels/Unsplash API не додаються в клієнт: усі фото завантажені локально, тож бандл не містить секретів. Джерела: [icecat.biz](https://icecat.biz/), [unsplash.com](https://unsplash.com/). Торгові марки та зображення належать відповідним правовласникам; Icecat використано в межах [Open Icecat fair use](https://iceclog.com/open-icecat-fair-use-policy/), Unsplash — за [Unsplash License](https://unsplash.com/license).

## Відповідність рівням

### E — зроблено

- Компоненти й пропси, списки зі стабільними `key` (у т.ч. `ProductCard`, `FilterRail`, `CartLine`).
- 12 товарів і 3D-карусель на головній: моделі, стрілки, опис і параметри.
- Вітальна сторінка: банер, секції «Про магазин», «Фічі» з 3D-вітриною, колекції й ательє.
- `useEffect` для `document.title`, скролу на нову сторінку, `Reveal`, `Toast`, `Drawer`, 3D-сцени.
- Керовані поля у формі оформлення.
- ESLint і Prettier, `npm run lint` та `npm run format:check` проходять без помилок і попереджень.
- Mermaid-дерево компонентів.

### D — зроблено

- React Router, вкладені layout-маршрути, lazy-сторінки, маршрут `/product/:id`, `/loyalty`, 404, `vercel.json` із rewrite, що не зачіпає `/api`.
- Публічний REST API: `GET /api/products`, `GET /api/product?id=` (Vercel Functions + спільний обробник для Vite dev/preview), `POST https://dummyjson.com/carts/add` для запису.
- Модулі API: `src/api/http.ts`, `src/api/products.ts`, `src/api/orders.ts`; `fetch` лише в `http.ts`.
- Стани loading / error / retry / empty: `CatalogSkeleton`, `PageLoader`, `ErrorState`, `EmptyState`.
- Скасування запитів: `AbortSignal` із `queryFn` → `apiRequest` → `fetch`; `useProduct` змінює ключ за id.

### C — зроблено

- Спільний стан у Zustand (за §2 бібліотека стану замінює `useReducer`/Context): кошик, обране, лояльність, UI.
- Власні хуки: `useCartDetails`, `useCatalogFilters`, `useDocumentTitle`, `useProducts`, `useProduct`, `useScrollToTop`.
- Форма React Hook Form + Zod із POST-запитом, `aria-invalid`, `aria-describedby`, фокусом на першій помилці, банером серверної помилки й success-екраном.
- axe-core без порушень на всіх маршрутах і відкритих панелях.
- Mermaid-діаграма потоку даних.

### B — зроблено

- Zustand для кошика, обраного, лояльності й UI-стану; серверні дані не дублюються в сторі.
- Compound Components (`Drawer`) із контекстом і нативним `<dialog>` + обґрунтування в README.

### A — зроблено

- TanStack Query замість власного коду запитів: `useQuery` з ключами `['products']` і `['products', 'detail', id]`, `useMutation` для форми чекауту, `invalidateQueries({ queryKey: ['products'] })` після успіху; `AbortSignal` передається у `fetch`.
- Мемоізація `ProductCard` через `React.memo`, проблема знайдена й виміряна React Profiler: 48 → 0 рендерів карток, `actualDuration` 27.4 → 3.6 мс (числа «до/після» — вище).
- Тести Vitest 5 + React Testing Library: 6 файлів, 16 тестів; `npm test` проходить; форма, лояльність і асинхронні запити перевіряються з підміненим API, зокрема на рівні `App`.
- TypeScript зі `strict: true`, без `any`; типізовано пропси, стан, форму, відповіді API та 3D-сцену; `tsc --noEmit` без помилок, входить у `npm run build`.

## Що залишилося зробити вручну

1. Прогнати axe DevTools у Chrome на задеплоєному сайті й додати скріншот у README.
2. Підготувати дві презентації за темами лекцій (для рівнів C/B) й узгодити їх із викладачем; підготуватися до усного захисту.
3. На захисті бути готовим наживо змінити код без AI-агента (наприклад, додати фільтр або підняти стан).

## Використання AI

- Дизайн-макет: Juice (генерація HTML/CSS-концепту).
- Реалізація: OpenCode з моделлю DeepSeek — каркас Vite, компоненти, стилі, валідація, перевірки. Оновлення до рівня A (міграція на строгий TypeScript, TanStack Query, публічний REST API замість MSW, тести Vitest + RTL, вимірювання React Profiler, реструктуризація компонентів, N!KO Club, README) виконано в OpenCode з моделлю DeepSeek V4.1 Flash; усі зміни перевірено `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm test`, `npm run build` і ручними сценаріями в браузері (каталог, товар, кошик, замовлення через DummyJSON, бонуси, axe-core 4.10.2).
- Зображення: Open Icecat для 10 товарів, локальні рендери Juice для Gibson, редакційні фото Unsplash; обробка та складання — Sharp поза застосунком.
- 3D: моделі надані автором проєкту; оптимізація `gltf-transform`, сцена й освітлення — React Three Fiber + Drei.
