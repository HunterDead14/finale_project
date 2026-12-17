# N!KO Store

Інтернет-магазин музичних інструментів і студійного обладнання. Дизайн — «Stage Noir»: чорний лак, слонова кістка, шампань-латунь і оксблад. Макет згенеровано в Juice, фронтенд реалізовано на React.

- **Деплой (Vercel):** https://store-sandy-nu-43.vercel.app/
- **Репозиторій:** https://github.com/HunterDead14/finale_project

**Заявлений рівень: A (91–100 балів).** Рівні накопичувальні: виконано вимоги E → D → C → B → A. Застосунок побудований на **Next.js 16 (App Router)** зі строгим TypeScript, TanStack Query, публічним REST API, мемоізацією з вимірюванням у React Profiler і тестами Vitest + React Testing Library.

## Що вміє застосунок

- Вітальна сторінка: банер із Telecaster, секції «Про магазин», «Фічі» з 3D-вітриною, колекції, ательє й фінальний CTA. Хедера на головній немає — він з'являється лише на внутрішніх сторінках.
- 3D-карусель: електрична гітара, колісна ліра та синтезатор Yamaha. Обрана модель по центру, інші — з боків/позаду; стрілки й кнопки змінюють вибір, а панель показує назву, опис і параметри. Модель можна обертати мишею/пальцем (OrbitControls), а кнопка «Роздивитися в 3D» відкриває великий перегляд у нативному `<dialog>`.
- Каталог із 12 інструментів із REST API: пошук, фільтри за категорією, брендом, ціною й наявністю, сортування. Стан фільтрів живе в URL.
- Картка інструменту з характеристиками, кількістю, обраним і додаванням у кошик.
- Кошик у двох виглядах: висувна панель і окрема сторінка; дані товарів підтягуються з кешу TanStack Query.
- Оформлення замовлення: React Hook Form + Zod, валідація, POST-запит на запис, помилка сервера, success-екран. Після успішного замовлення кошик очищається, а кеш товарів інвалідується.
- Обране з збереженням у `localStorage`.
- Адаптивна навігація, мобільне меню, 404, сторінка ательє.
- Доступність: skip-link, нативний `<dialog>` з focus trap, `aria-invalid`, `aria-describedby`, `aria-live`, клавіатурний сценарій.
- Стани завантаження (скелетон каталогу, `PageLoader`), помилки з кнопкою повтору (`ErrorState`) і порожнього результату (`EmptyState`) на всіх маршрутах, де є серверні дані.

## Стек

- **Next.js 16.5 (App Router, Turbopack)** + React 19
- **TypeScript 6** (`strict: true`, `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`, без `any`)
- **TanStack Query 5** — серверні дані, кеш, мутація замовлення, інвалідація
- Zustand 5 — клієнтський стан (кошик, обране, UI) + `persist`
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
npm run dev      # http://localhost:3000
```

Скрипти:

```bash
npm run dev          # next dev
npm run build        # next build (production-збірка + перевірка типів)
npm run start        # next start (production-сервер)
npm run lint         # ESLint (TypeScript + React Hooks + Fast Refresh)
npm run format       # Prettier --write
npm run format:check # Prettier --check
npm run typecheck    # tsc --noEmit
npm run test         # Vitest (5 файлів, 11 тестів)
npm run test:watch   # Vitest у watch-режимі
```

`.env.example` описує необов'язкову змінну `NEXT_PUBLIC_API_URL` (базовий URL API каталогу). За замовчуванням використовується `/api`. Секретів у змінних немає: усе, що потрапляє у `NEXT_PUBLIC_*`, бачить користувач.

## Маршрути (App Router)

| URL             | Файл                               | Що показує                                  |
| --------------- | ---------------------------------- | ------------------------------------------- |
| `/`             | `app/(home)/page.tsx`              | вітальна сторінка N!KO Store (без хедера)   |
| `/catalog`      | `app/(site)/catalog/page.tsx`      | каталог, фільтри й пошук у query-параметрах |
| `/product/:id`  | `app/(site)/product/[id]/page.tsx` | сторінка інструменту (`id` із параметра)    |
| `/cart`         | `app/(site)/cart/page.tsx`         | кошик                                       |
| `/checkout`     | `app/(site)/checkout/page.tsx`     | форма оформлення                            |
| `/favorites`    | `app/(site)/favorites/page.tsx`    | обране                                      |
| `/about`        | `app/(site)/about/page.tsx`        | ательє                                      |
| будь-який інший | `app/not-found.tsx`                | 404 зі статусом 404 і layout-ом сайту       |

`app/(home)` і `app/(site)` — route groups: вони не додаються до URL, але дають головній та внутрішнім сторінкам різні layout-и.

## Структура проєкту

```text
app/                         Next.js App Router
  layout.tsx                 кореневий layout: html/body, metadata, шрифти, глобальні стилі, <Providers>
  providers.tsx              'use client': QueryClientProvider, SplitTransitionProvider, регідратація Zustand
  error.tsx                  error boundary із кнопкою повтору
  not-found.tsx              404 у SiteLayout + NotFoundPage (реальний HTTP 404)
  (home)/layout.tsx          route group головної → HomeLayout
  (home)/page.tsx            / → HomePage
  (site)/layout.tsx          route group внутрішніх сторінок → SiteLayout
  (site)/catalog/page.tsx    /catalog (Suspense + CatalogSkeleton навколо CatalogPage)
  (site)/product/[id]/page.tsx
  (site)/cart/page.tsx, checkout/page.tsx, favorites/page.tsx, about/page.tsx
  api/products/route.ts      GET /api/products (Next Route Handler)
  api/product/route.ts       GET /api/product?id=:id (Next Route Handler)
server/                      спільна серверна логіка (без залежності від Vite/Vercel Functions)
  api.ts                     handleApiRequest(request): Response
  data/products.ts           дані каталогу (використовує лише сервер)
src/
  api/                       http.ts (fetch + ApiError), products.ts, orders.ts (DummyJSON)
  components/
    cart/                    CartLineItem, CartSummary, CartDrawerItem
    catalog/                 ActiveFilters, CatalogSkeleton, FilterRail, ProductCard
    checkout/                CheckoutContactSection, CheckoutDeliverySection, CheckoutField,
                             CheckoutOrderSummary, CheckoutSteps, CheckoutSuccess
    home/                    Hero3DScene, HeroShowcase, CarouselModel, HeroPlatform,
                             SceneLoadingOverlay, ShowcasePanel, ShowcaseControls, Home* секції,
                             ModelViewer*, StudioRig
    layout/                  Header, HeaderSearch, Footer, CartDrawer, MobileMenu, CartFlow.test.tsx
    product/                 ProductDetails, ProductGallery, ProductPurchase, ProductSpecs, RelatedProducts
    ui/                      BrandMark, Drawer, EmptyState, ErrorState, PageLoader, PageTransition,
                             QuantityStepper, Reveal, Select, SplitOverlay, SplitTransition, Toast
  context/                   SplitTransitionContext.ts
  data/showcaseModels.ts     три 3D-моделі hero (клієнтські дані)
  hooks/                     useProducts, useProduct, useCartDetails, useCatalogFilters, useCheckout,
                             useHeroShowcase, useSelect, useSplitTransitionController,
                             useDocumentTitle, useScrollToTop
  layouts/                   HomeLayout, SiteLayout (приймають children замість React Router Outlet)
  query/queryClient.ts       createQueryClient, queryKeys
  schemas/checkoutSchema.ts  Zod-схема, типи входу/виходу форми та CheckoutFieldName
  store/                     cartStore, favoritesStore, uiStore + selectors, stores.test.ts
  styles/                    tokens.css, layout.css, catalog.css, drawer.css, pages.css,
                             home.css, split.css, states.css
  test/                      setup.ts, render.tsx, fixtures.ts, nextNavigationMock.ts, nextLinkMock.tsx
  types/                     catalog.ts, order.ts, select.ts, showcase.ts
  utils/                     catalogFilters.ts, format.ts, motion.ts
  views/                     екранні компоненти сторінок + тести (назва views, щоб Next не плутав із Pages Router)
next.config.ts               конфіг Next (turbopack.root, poweredByHeader: false)
vitest.config.ts             конфіг Vitest + React Testing Library
public/                      локальні фото, 3D-моделі, favicon, robots.txt
```

### Потік рендеру (return) і layout-и

1. `app/layout.tsx` (Server Component) повертає `<html lang="uk"><head>…шрифти…</head><body><Providers>{children}</Providers></body></html>`, експортує `metadata` і `viewport` та імпортує глобальні стилі.
2. `app/providers.tsx` (`'use client'`) створює `QueryClient` через `useState(createQueryClient)`, обгортає children у `QueryClientProvider` і `SplitTransitionProvider`; у `useEffect` викликає `persist.rehydrate()` для кошика й обраного, щоб уникнути SSR-розбіжностей із `localStorage`.
3. `app/(home)/layout.tsx` повертає `<HomeLayout>{children}</HomeLayout>`: `HomeLayout` (клієнтський) рендерить `<div className="app"><main id="main-content" className="app-main"><PageTransition>{children}</PageTransition></main></div>` — без хедера й футера.
4. `app/(site)/layout.tsx` повертає `<SiteLayout>{children}</SiteLayout>`: `SiteLayout` рендерить skip-link, `Header`, `<main>` із `PageTransition`, `Footer`, `CartDrawer`, `MobileMenu`, `Toast`; `useScrollToTop()` викликається в обох layout-ах, `closePanels` закриває панелі при виході з layout-у.
5. `PageTransition` використовує `usePathname()` із `next/navigation` як `key`, тому перехід між сторінками має fade/translate/blur, а зміна query-параметрів каталогу анімацію не перезапускає.
6. Next.js сам код-сплітить маршрути; важкі 3D-компоненти (`Hero3DScene`, `ModelViewerModal`) додатково вантажаться через `React.lazy` + `Suspense` лише на головній.
7. **Стан відокремлено від рендеру:** `CheckoutPage` використовує `useCheckout` (RHF + Zod + `useMutation` + інвалідація), `HeroShowcase` — `useHeroShowcase`, `Select` — `useSelect`, `SplitTransitionProvider` — `useSplitTransitionController`. Zustand-селектори (`selectCartCount`, `selectCartItems`, `selectFavoriteIds`, `selectFavoritesCount`, `selectIsCartOpen`, `selectIsMenuOpen`, `selectToast`) живуть у store-файлах. Чиста фільтрація каталогу — в `src/utils/catalogFilters.ts`.
8. **Навігація Next.js:** `next/link` у `Header`, `Footer`, `MobileMenu`, картках і кошику; активний пункт меню обчислюється через `usePathname()`; пошук у шапці та фільтри каталогу оновлюють URL через `useRouter().replace/push` + `useSearchParams()`; `SplitLink` виконує `router.push(href)` після split-анімації; `ProductPage` читає `id` через `useParams()`.
9. **404:** `app/not-found.tsx` обгортає `NotFoundPage` у `SiteLayout`, тому невідомий URL (зокрема `/loyalty`) повертає HTTP 404 із хедером/футером.

## Публічний REST API та робота з даними

### Ендпоінти

| Метод | URL                               | Призначення                                                                   | Де реалізовано                      |
| ----- | --------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------- |
| GET   | `/api/products`                   | список інструментів, категорії, бренди, лічильники                            | `app/api/products/route.ts`         |
| GET   | `/api/product?id=:id`             | один інструмент за `id`; 404, якщо не знайдено                                | `app/api/product/route.ts`          |
| POST  | `https://dummyjson.com/carts/add` | створення замовлення (імітація запису: DummyJSON повертає кошик, не зберігає) | `src/api/orders.ts` (публічний API) |

- Ключів API немає: обидва API публічні та працюють із браузера. DummyJSON підтримує CORS.
- **Каталог** віддають Next.js Route Handlers (`app/api/products/route.ts`, `app/api/product/route.ts`), які викликають спільний обробник `handleApiRequest` із `server/api.ts`; дані — `server/data/products.ts`. Жодного `vercel.json` чи окремих Vercel Functions не потрібно: Next автоматично розгортає Route Handlers на Vercel.
- **Запис** іде в публічний DummyJSON `POST /carts/add` (імітація, дозволена умовою для теми «Інтернет-магазин»). Сервер повертає створений кошик; після успіху застосунок сам очищає кошик і інвалідує кеш товарів. Після перезавантаження сторінки каталог знову показує початкові дані — це очікувано для імітованого запису.
- Production на Vercel перевірено 17.12.2026 (Next.js-деплой): `GET /api/products` повертає 12 товарів, `GET /api/product?id=3` — Neumann U87 Ai, `GET /api/product?id=999` — 404, `/no-such-page` і `/loyalty` — HTTP 404 зі сторінкою 404, `/catalog`, `/product/3`, `/` повертають 200; у браузері працюють пошук, сортування, перехід на товар, кошик і checkout. Локально також перевірено `npm run build && npm run start`.
- Щоб перевірити стан помилки API вручну, запустіть застосунок із недоступним `NEXT_PUBLIC_API_URL` (наприклад, `NEXT_PUBLIC_API_URL=https://invalid.example`) або вимкніть мережу: каталог і сторінка товару покажуть `ErrorState` з кнопкою «Спробувати ще раз». Стани loading / error / empty також покриті тестами з підміненим API.

### TanStack Query (рівень A)

- `src/query/queryClient.ts` — `QueryClient` (staleTime 60 с, retry 1, без refetch на фокус) і фабрика ключів: `['products']`, `['products', 'detail', id]`. На клієнті створюється один раз у `app/providers.tsx`.
- `src/hooks/useProducts.ts` і `src/hooks/useProduct.ts` — тонкі обгортки над `useQuery`. Вони передають `signal` із `queryFn` у `fetch`, тому під час швидкої навігації або зміни id попередні запити скасовуються, а застарілі дані не показуються.
- `src/hooks/useCartDetails.ts` — власний хук, який поєднує клієнтський кошик Zustand (`{ id, qty }`) із серверними товарами з кешу `['products']` через `useMemo`; його читають `CartDrawer`, `CartPage`, `CheckoutPage` (а `Header` рахує кількість примітивним селектором).
- `useCheckout` (логіка `CheckoutPage`) використовує `useMutation`: `mutationFn` викликає `createOrder` (`src/api/orders.ts`), `onSuccess` очищає кошик, показує success-екран і викликає `queryClient.invalidateQueries({ queryKey: ['products'] })` — активні запити каталогу/деталей перезапитуються, а закешовані деталі стають stale.
- `src/api/http.ts` — спільний типізований `fetch`-клієнт із `AbortSignal`, `ApiError` і необов'язковим `baseUrl`; `src/api/products.ts` і `src/api/orders.ts` — окремі модулі API, у компонентах `fetch` немає.

## Дерево компонентів

```mermaid
flowchart TD
  RootLayout["app/layout.tsx"] --> Providers
  Providers --> SplitTransitionProvider
  SplitTransitionProvider --> SplitTransition
  Providers --> HomeLayout
  Providers --> SiteLayout

  HomeLayout --> PageTransitionHome["PageTransition"]
  PageTransitionHome --> HomePage

  SiteLayout --> Header
  SiteLayout --> PageTransitionSite["PageTransition"]
  SiteLayout --> Footer
  SiteLayout --> CartDrawer
  SiteLayout --> MobileMenu
  SiteLayout --> Toast

  PageTransitionSite --> CatalogPage
  PageTransitionSite --> ProductPage
  PageTransitionSite --> CartPage
  PageTransitionSite --> CheckoutPage
  PageTransitionSite --> FavoritesPage
  PageTransitionSite --> AboutPage
  RootLayout --> NotFound["app/not-found.tsx"]
  NotFound --> SiteLayout
  NotFound --> NotFoundPage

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
  HeroShowcase --> ShowcasePanel
  HeroShowcase --> ShowcaseControls
  HeroShowcase --> Hero3DScene
  HeroShowcase --> ModelViewerModal
  Hero3DScene --> CarouselModel
  Hero3DScene --> HeroPlatform
  Hero3DScene --> SceneLoadingOverlay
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

  CartPage --> CartLineItem
  CartPage --> CartSummary
  CartLineItem --> QuantityStepper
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
  CartDrawer --> CartDrawerItem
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
  NextApi[("Next Route Handlers<br/>app/api/products/route.ts<br/>app/api/product/route.ts")]
  ServerHandler[("server/api.ts<br/>handleApiRequest")]
  ProductsData[("server/data/products.ts")]
  OrdersApi[("src/api/orders.ts")]
  DummyJson[("DummyJSON<br/>POST /carts/add")]
  CartStore[("Zustand cartStore<br/>items: {id, qty} + persist")]
  FavStore[("Zustand favoritesStore<br/>ids + persist")]
  UiStore[("Zustand uiStore<br/>isCartOpen, isMenuOpen, toast")]
  CartDetails[("useCartDetails<br/>useMemo")]

  ProductsHook <-- "queryKey, signal" --> QueryCache
  ProductsHook -- "queryFn({ signal })" --> ProductsApi
  ProductsApi --> Http
  Http -- "/api/*" --> NextApi
  NextApi --> ServerHandler
  ServerHandler --> ProductsData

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

  CheckoutPage -- "useCheckout: useMutation → createOrder(payload)" --> OrdersApi
  OrdersApi --> Http
  Http -- "https://dummyjson.com/carts/add" --> DummyJson
  CheckoutPage -- "onSuccess: clearCart()" --> CartStore
  CheckoutPage -- "onSuccess: invalidateQueries(['products'])" --> QueryCache

  CartStore -- "selectCartCount" --> Header
  CartStore --> CartDrawer
  CartStore --> CartPage
  CartStore --> CheckoutPage
  FavStore --> Header
  FavStore --> ProductCard
  FavStore --> FavoritesPage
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
- Dev-збірка React 19.3.1 зі `StrictMode` (тому в dev кожен рендер виконується двічі), Chromium, viewport 800 px.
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
- Додатково `Header` читає кількість товарів у кошику примітивним селектором Zustand (`selectCartCount`) замість `useCartDetails`, тому шапка не залежить від запиту товарів і не перерендерюється разом із ним.

`baseDuration` після фіксу лишається високим, бо це теоретична вартість повного рендеру піддерева без мемоізації; фактичний `actualDuration` впав у ~7.6 раза, а рендери карток — до нуля.

## Тести (рівень A)

Vitest 5 + React Testing Library + `@testing-library/jest-dom` + `@testing-library/user-event`, середовище jsdom. Конфігурація — у `vitest.config.ts`, setup — `src/test/setup.ts`, хелпер рендеру з `QueryClientProvider` — `src/test/render.tsx`, фікстури — `src/test/fixtures.ts`. Оскільки тести рендерять клієнтські компоненти поза Next.js runtime, у setup глобально підмінюються `next/navigation` (стан-залежний мок `src/test/nextNavigationMock.ts` із `usePathname`, `useSearchParams`, `useParams`, `useRouter`) і `next/link` (`src/test/nextLinkMock.tsx`, рендерить `<a href>`). Модулі API підмінюються через `vi.mock('../api/products')` і `vi.mock('../api/orders')`.

`npm test` — **5 файлів, 11 тестів, усі проходять**:

| Файл                                      | Що перевіряє                                                                                                                                                                                         |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/views/CatalogPage.test.tsx`          | стан завантаження → список із підміненого API; Next `<Link>` має `href="/product/1"`; помилка з кнопкою повтору й повторний запит; порожній результат пошуку через оновлення URL і скидання фільтрів |
| `src/views/ProductPage.test.tsx`          | завантаження товару за `id` із `useParams()` (мок next/navigation) і передавання `AbortSignal` в API; 404 → `NotFoundPage`, якщо API повернув `null`                                                 |
| `src/views/CheckoutPage.test.tsx`         | валідація Zod з `aria-invalid`/`aria-describedby`; успішна мутація: payload, success-екран, очищення кошика, `invalidateQueries(['products'])`; помилка сервера не очищає кошик                      |
| `src/components/layout/CartFlow.test.tsx` | спільний стан Zustand: активне посилання `Header` (`usePathname` + `href`), лічильник кошика, вміст `CartDrawer`; відкриття/закриття compound-панелі `Drawer`                                        |
| `src/store/stores.test.ts`                | `cartStore` (додавання, сумування кількості, видалення, очищення) і `favoritesStore` (перемикання, очищення)                                                                                         |

## TypeScript (рівень A)

- `tsconfig.json`: `strict: true`, `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`, `verbatimModuleSyntax`, `jsx: react-jsx`, `moduleResolution: bundler`, plugin `next`; у `include` — `next-env.d.ts`, усі `.ts/.tsx`, `.next/types`; Next під час збірки сам генерує `next-env.d.ts` (у `.gitignore`).
- Типи предметної області — `src/types/catalog.ts` (`Product`, `ProductSpec`, `ProductsResponse`), `src/types/order.ts` (`OrderPayload`, `OrderResponse`, `DeliveryMethod`), `src/types/select.ts`, `src/types/showcase.ts`.
- Типізовано пропси всіх компонентів, стан Zustand (`create<CartState>()(...)`), відповіді API (`apiRequest<T>`), вхід/вихід форми (`CheckoutFormInput` / `CheckoutFormOutput` через `z.input`/`z.output`), події, R3F-сцену (`THREE.Object3D`, `THREE.Mesh`, `THREE.Group`), layout-и Next із `children: ReactNode`.
- `any` у коді немає (лише `expect.any(AbortSignal)` у тесті). `npm run typecheck` і `npm run build` (`next build`, який також перевіряє типи) проходять без помилок.
- ESLint налаштовано на `**/*.{ts,tsx}` через `typescript-eslint`, правила React Hooks і Fast Refresh збережені; для Next-конвенції `metadata`/`viewport` дозволені як export names.

## Доступність (рівень C)

Перевірено **axe-core 4.10.2** (рушій axe DevTools) із тегами WCAG 2.1 A/AA (17.12.2026, локальна production-збірка Next.js `npm run start`, після завершення анімації `PageTransition`):

| Екран                                | Порушення |
| ------------------------------------ | --------- |
| `/` (вітальна)                       | 0         |
| `/catalog` (у т.ч. відкритий Select) | 0         |
| `/product/1`                         | 0         |
| `/cart` (порожній)                   | 0         |
| `/checkout` (порожній)               | 0         |
| `/favorites`                         | 0         |
| `/about`                             | 0         |
| `/no-such-page` (404)                | 0         |
| відкритий кошик (`CartDrawer`)       | 0         |
| відкрите мобільне меню               | 0         |

Примітка: під час самої анімації входу сторінки (`opacity` у `PageTransition`) axe може тимчасово фіксувати `color-contrast`; після завершення анімації порушень немає. Перед захистом треба окремо прогнати розширення axe DevTools у Chrome на задеплоєному сайті й додати скріншот у README — це вимога курсу.

Основний сценарій проходить клавіатурою: skip-link, Tab/Shift+Tab, Enter у формі, Esc у `<dialog>` (кошик, мобільне меню, 3D-огляд). Помилки форми мають `role="alert"`, `aria-invalid`, `aria-describedby`; після невдалої валідації фокус ставиться на перше поле з помилкою.

## Кастомний компонент і роутер

- **Кастомний компонент:** `src/components/ui/Select.tsx` — доступний select-only combobox за ARIA APG (клавіатура ↑ ↓ Home End Enter Esc, `aria-activedescendant`, закриття по кліку поза меню) для сортування каталогу; логіка — в `src/hooks/useSelect.ts`. Другий приклад — compound `Drawer` на нативному `<dialog>`.
- **Роутер:** Next.js App Router: route groups `(home)`/`(site)` з різними layout-ами, динамічний сегмент `product/[id]`, `app/not-found.tsx`, `app/error.tsx`; навігація — `Link` із `next/link`, `useRouter`, `usePathname`, `useSearchParams`, `useParams` із `next/navigation`, переходи з головної — через `SplitLink`.

## Відповіді на коментарі попереднього рев'ю (14.12.2026)

| Коментар                                              | Що зроблено в поточній версії                                                                                                                                                                                                                                                                                                                                                                                               |
| ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| «Мок апі має бути в App» / «Замокати апі»             | Рантайм працює з реальним API: Next.js Route Handlers `/api/*` + DummyJSON для запису. Для тестів API підмінюється через `vi.mock`, а Next-навігація — через `src/test/setup.ts` (`nextNavigationMock`, `nextLinkMock`); сторінкові тести перевіряють роутерні хуки й `href` без запуску Next-сервера. Якщо викладач наполягатиме на MSW у рантаймі, його можна повернути як окремий dev-режим, не змінюючи production-API. |
| «Функцію перенести на рівень layout»                  | `useScrollToTop()` викликається в `HomeLayout` і `SiteLayout`; самі layout-и приймають `children` і підключені через `app/(home)/layout.tsx` та `app/(site)/layout.tsx`, тому спільної логіки в сторінках немає.                                                                                                                                                                                                            |
| «Порозібратися з перенесенням HomeLayout-компонентів» | `HomeLayout` містить лише `<main>` і `PageTransition`; секції головної — у `components/home/`, layout-компоненти — у `components/layout/`, спільні UI-компоненти — у `components/ui/`, feature-компоненти — у `components/catalog`, `components/product`, `components/checkout`, `components/cart`.                                                                                                                         |
| «Проаналізувати return та флоудіаграму»               | У README описано ланцюжок `return` від `app/layout.tsx` і `Providers` через route-group layout-и до сторінок і секцій; Mermaid-діаграми дерева компонентів і потоку даних оновлено під фактичний код Next.js.                                                                                                                                                                                                               |
| «Проаналізувати / реалізувати компонентний підхід»    | Великі сторінки розбиті на feature-компоненти; повторювані стани й контроли — в `components/ui`; `Drawer` — Compound Components; `ProductCard` — `React.memo`; стан і логіка — в окремих хуках.                                                                                                                                                                                                                             |
| «Лояльність добавити» (імовірно «лояут»)              | Уточнено: ідеться про layout, а не про програму лояльності. Layout-структура описана вище: `HomeLayout`/`SiteLayout` + Next route groups; окрему програму лояльності не додано (маршрут `/loyalty` повертає 404).                                                                                                                                                                                                           |
| «Layout у App та main»                                | У Next роль `main.tsx` виконує `app/layout.tsx` (html/body, metadata, шрифти, стилі, `<Providers>`), а роль `App.tsx` — route-group layout-и `app/(home)/layout.tsx` і `app/(site)/layout.tsx` із `HomeLayout`/`SiteLayout`.                                                                                                                                                                                                |
| «Кастомний компонент»                                 | `Select` (ARIA combobox, `useSelect`) і compound `Drawer` на `<dialog>`; обидва використовуються в реальних сценаріях.                                                                                                                                                                                                                                                                                                      |
| «Роутер»                                              | Next.js App Router: route groups, `[id]`, `not-found.tsx`, `error.tsx`, `Link`/`useRouter`/`useParams`/`useSearchParams`, 404 з реальним HTTP-статусом.                                                                                                                                                                                                                                                                     |

## Анімації та 3D

- `PageTransition` перемонтовує вміст за `usePathname()` і дає м'який вхід: opacity + translateY + короткий blur. Зміна query-параметрів на каталозі не перезапускає анімацію.
- `Reveal` — поява секцій через `IntersectionObserver` із затримками; без бібліотек; SSR-безпечний початковий стан.
- Герой — справжня WebGL-сцена на React Three Fiber: три GLB-моделі, камера, світло, контактні тіні й OrbitControls.
- `HeroShowcase` монтує 3D-сцену лише після потрапляння у viewport (або одразу на клієнті без `IntersectionObserver`) і попередньо завантажує чанки через `requestIdleCallback`/`setTimeout`.
- Обрана модель стоїть у центрі, дві інші — з боків/позаду, з меншим масштабом і прозорістю. Стрілки та кнопки внизу перемикають модель; панель ліворуч оновлює бренд, категорію, назву, опис і параметри.
- Клік по активній моделі або кнопка «Роздивитися в 3D» відкриває великий перегляд у нативному `<dialog>`: більший canvas, OrbitControls, опис, цитата й історія моделі. Закриття — кнопка, Esc або клік по фону.
- Освітлення — `RoomEnvironment` + spot/directional/point lights; без зовнішніх HDR-файлів.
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

- Next.js App Router: route groups `(home)`/`(site)`, вкладені layout-и, сторінка деталей `/product/[id]`, `app/not-found.tsx` зі статусом 404, `app/error.tsx`; `vercel.json` не потрібен.
- Публічний REST API: `GET /api/products`, `GET /api/product?id=` (Next Route Handlers + спільний обробник `server/api.ts`), `POST https://dummyjson.com/carts/add` для запису.
- Модулі API: `src/api/http.ts`, `src/api/products.ts`, `src/api/orders.ts`; `fetch` лише в `http.ts`.
- Стани loading / error / retry / empty: `CatalogSkeleton`, `PageLoader`, `ErrorState`, `EmptyState`.
- Скасування запитів: `AbortSignal` із `queryFn` → `apiRequest` → `fetch`; `useProduct` змінює ключ за id.

### C — зроблено

- Спільний стан у Zustand (за §2 бібліотека стану замінює `useReducer`/Context): кошик, обране, UI.
- Власні хуки: `useCartDetails`, `useCatalogFilters`, `useDocumentTitle`, `useProducts`, `useProduct`, `useScrollToTop`, `useCheckout`, `useHeroShowcase`, `useSelect`, `useSplitTransitionController`.
- Форма React Hook Form + Zod із POST-запитом, `aria-invalid`, `aria-describedby`, фокусом на першій помилці, банером серверної помилки й success-екраном.
- axe-core без порушень на всіх маршрутах і відкритих панелях.
- Mermaid-діаграма потоку даних.

### B — зроблено

- Zustand для кошика, обраного й UI-стану; серверні дані не дублюються в сторі.
- Compound Components (`Drawer`) із контекстом і нативним `<dialog>` + обґрунтування в README.

### A — зроблено

- TanStack Query замість власного коду запитів: `useQuery` з ключами `['products']` і `['products', 'detail', id]`, `useMutation` для форми чекауту, `invalidateQueries({ queryKey: ['products'] })` після успіху; `AbortSignal` передається у `fetch`.
- Мемоізація `ProductCard` через `React.memo`, проблема знайдена й виміряна React Profiler: 48 → 0 рендерів карток, `actualDuration` 27.4 → 3.6 мс (числа «до/після» — вище).
- Тести Vitest 5 + React Testing Library: 5 файлів, 11 тестів; `npm test` проходить; форма й асинхронні запити перевіряються з підміненим API, Next-навігація — через моки `next/navigation` і `next/link`.
- TypeScript зі `strict: true`, без `any`; типізовано пропси, стан, форму, відповіді API та 3D-сцену; `tsc --noEmit` без помилок, входить у `next build`.

## Що залишилося зробити вручну

1. Запушити локальний коміт у GitHub (push потребує повторної авторизації Git Credential Manager; production уже оновлено через Vercel CLI).
2. Прогнати axe DevTools у Chrome на задеплоєному сайті й додати скріншот у README.
3. Підготувати дві презентації за темами лекцій (для рівнів C/B) й узгодити їх із викладачем; підготуватися до усного захисту.
4. На захисті бути готовим наживо змінити код без AI-агента (наприклад, додати фільтр або підняти стан).

## Використання AI

- Дизайн-макет: Juice (генерація HTML/CSS-концепту).
- Реалізація: OpenCode з моделлю DeepSeek — каркас, компоненти, стилі, валідація, перевірки. Оновлення до рівня A (строгий TypeScript, TanStack Query, публічний REST API, тести Vitest + RTL, вимірювання React Profiler, реструктуризація компонентів і стану) та міграція з Vite/React Router на Next.js 16 App Router виконано в OpenCode з моделлю DeepSeek V4.1 Flash; зміни перевірено `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm test`, `npm run build` і ручними сценаріями в браузері (каталог, пошук, товар, кошик, checkout, 3D-карусель, axe-core 4.10.2).
- Зображення: Open Icecat для 10 товарів, локальні рендери Juice для Gibson, редакційні фото Unsplash; обробка та складання — Sharp поза застосунком.
- 3D: моделі надані автором проєкту; оптимізація `gltf-transform`, сцена й освітлення — React Three Fiber + Drei.
