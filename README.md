# N!KO Store

Інтернет-магазин музичних інструментів і студійного обладнання. Дизайн — «Stage Noir»: чорний лак, слонова кістка, шампань-латунь і оксблад. Макет згенеровано в Juice, фронтенд реалізовано на React.

- **Деплой (Vercel):** https://store-sandy-nu-43.vercel.app/
- **Репозиторій:** https://github.com/HunterDead14/finale_project

**Цільовий рівень:** B (83–90 балів). Поточний стан — робочий фронтенд; API працює через справжні `fetch`-запити з MSW-моком (за рекомендацією викладача), а для реального бекенду достатньо задати `VITE_API_URL`.

## Що вміє застосунок

- Вітальна сторінка: анімоване інтро, банер із Telecaster, секції «Про магазин», «Фічі» з 3D-вітриною, колекції, ательє й фінальний CTA. Хедера на головній немає — він з'являється лише на внутрішніх сторінках.
- 3D-карусель: електрична гітара, колісна ліра та синтезатор Yamaha. Обрана модель по центру, інші — з боків/позаду; стрілки й кнопки змінюють вибір, а панель показує назву, опис і параметри.
- Обрану модель можна обертати мишею/пальцем (OrbitControls) і розглядати з різних боків.
- Каталог із 12 інструментів: пошук, фільтри за категорією, брендом, ціною й наявністю, сортування. Стан фільтрів живе в URL.
- Картка інструменту з характеристиками, кількістю, обраним і додаванням у кошик.
- Кошик у двох виглядах: висувна панель і окрема сторінка.
- Оформлення замовлення: React Hook Form + Zod, валідація, серверна помилка, success-екран.
- Обране з збереженням у `localStorage`.
- Адаптивна навігація, мобільне меню, 404, сторінка ательє.
- Доступність: skip-link, нативний `<dialog>` з focus trap, `aria-invalid`, `aria-describedby`, `aria-live`, клавіатурний сценарій.
- Товарні фото: 10 з Open Icecat, 2 локальні рендери Gibson; редакційні фото — Unsplash (докладніше — нижче).

## Стек

- Vite 8, React 19, React Router 7
- Three.js 0.187 + React Three Fiber 9 + Drei 10
- Zustand 5 (`persist` для кошика й обраного)
- React Hook Form 7 + Zod 4 + `@hookform/resolvers`
- CSS із дизайн-токенами, Cormorant Garamond + Manrope
- ESLint 10 + Prettier 3
- Lucide React для іконок
- MSW 3 (Mock Service Worker) для API-моку через `fetch`

## Запуск

```bash
npm install
npm run dev
```

Збірка й перевірки:

```bash
npm run lint
npm run format:check
npm run build
npm run preview
```

## Маршрути

| Маршрут        | Що показує                                  |
| -------------- | ------------------------------------------- |
| `/`            | вітальна сторінка N!KO Store                |
| `/catalog`     | каталог, фільтри й пошук у query-параметрах |
| `/product/:id` | сторінка інструменту                        |
| `/cart`        | кошик                                       |
| `/checkout`    | форма оформлення                            |
| `/favorites`   | обране                                      |
| `/about`       | ательє                                      |
| `*`            | 404                                         |

## Оптимізація, layout і API через MSW

- **Layout через React Router**: `src/layouts/HomeLayout.jsx` (без хедера й футера) та `src/layouts/SiteLayout.jsx` (Header, Footer, CartDrawer, MobileMenu, Toast) рендерять `<Outlet />`. `useScrollToTop()` викликається всередині кожного layout, а `SiteLayout` при розмонтуванні закриває кошик і мобільне меню. `App.jsx` містить лише стан інтро, провайдери й декларацію маршрутів.
- **Компонентний підхід**: великі JSX-файли розділені на окремі компоненти:
  - `HomePage` компонує `HomeHero`, `HomeBrandMarquee`, `HomeAbout`, `HomeFeatures`, `HomeCollections`, `HomeAtelier`, `HomeFinalCta`, `HomeFooter` та `IntroCurtain`;
  - `CheckoutPage` — це `CheckoutContactSection`, `CheckoutDeliverySection`, `CheckoutOrderSummary`, `CheckoutSteps`, `CheckoutSuccess`, спільне поле `CheckoutField` і схема `src/schemas/checkoutSchema.js`;
  - `ProductPage` — це `ProductDetails`, `ProductGallery`, `ProductPurchase`, `ProductSpecs`, `RelatedProducts`;
  - `IntroCurtain` використовує `IntroScene` та `IntroIcons` (SVG-іконки в окремому файлі);
  - `Header` і `Footer` використовують спільний `BrandMark`, а пошук винесено в `HeaderSearch`.
- **Стан**: Zustand відповідає лише за клієнтський стан — `cartStore` (`{ id, qty }`), `favoritesStore` (`ids`) і `uiStore` (`isCartOpen`, `isMenuOpen`, `toast`, `closePanels`). Форма чекауту живе в React Hook Form + `FormProvider`, тому секції форми читають `register`/`errors`/`useWatch` через `useFormContext` без prop drilling. Локальні `useState` залишились тільки для суто локального UI (кількість товару, відкритий Select, фаза інтро). Серверні дані зберігаються в API-хуках `useProducts`/`useProduct`, а не в Zustand.
- **Code splitting**: усі сторінки, крім головної, завантажуються через `React.lazy` + `Suspense` (`PageLoader`). Важкі залежності форми (`react-hook-form`, `zod`) винесені в окремий чанк `CheckoutPage`, тому основний бандл зменшився.
- **MSW стартує в App**: `main.jsx` тепер лише монтує `<BrowserRouter><App /></BrowserRouter>`. Хук `useMockApi()` викликається в `App.jsx`, через `src/mocks/start.js` запускає Service Worker і повертає `isApiReady`; поки мок-API стартує, `App` показує `PageLoader`. Це гарантує, що перші `fetch`-запити не підуть раніше, ніж MSW буде готовий.
- **MSW API**: `src/mocks/handlers.js` описує `GET /api/products`, `GET /api/products/:id` і `POST /api/orders`, а `src/mocks/browser.js` + `public/mockServiceWorker.js` перехоплюють справжні `fetch`-запити (їх видно у вкладці Network). `src/api/http.js` — fetch-клієнт з `AbortSignal`, `ApiError` і базою `VITE_API_URL` або `/api`; `src/api/products.js` містить `getProducts()` / `getProductById()`, `src/api/orders.js` — `createOrder()`.
- **MSW лише для `/api/*`**: на початку fetch-обробника `public/mockServiceWorker.js` додано bypass для навігації, `/models/*.glb`, зображень та інших статичних файлів. Тому в консолі немає попереджень MSW для Glb-моделей і немає помилок passthrough під час перезавантаження сторінки. Якщо перегенерувати воркер через `npx msw init public/`, цей блок треба повернути.
- **Реальний API**: якщо задати `VITE_API_URL` (див. `.env.example`), MSW не запускається, і ті самі запити йдуть на реальний REST API. Без змінної (dev і Vercel-демо) працює MSW-мок.
- **Стан запитів**: хуки `useProducts` і `useProduct` повертають `status` (`loading | success | error`), `error`, `retry`; попередні запити скасовуються через `AbortController`. Каталог показує `CatalogSkeleton`, сторінка товару — `PageLoader`, помилки — `ErrorState` з кнопкою повтору.
- **Кастомний компонент**: `src/components/Select.jsx` — доступний select-only combobox (ARIA, клавіатура ↑ ↓ Home End Enter Esc, закриття по кліку поза меню) для сортування каталогу.
- **Демонстрація помилки API**:

  ```js
  localStorage.setItem('niko:api-fail', '1'); // MSW повертатиме 503
  localStorage.removeItem('niko:api-fail'); // вимкнути
  ```

  Після цього оновіть сторінку каталогу або товару — з'явиться стан помилки з кнопкою «Спробувати ще раз».

## Дерево компонентів

```mermaid
flowchart TD
  App --> SplitTransitionProvider
  SplitTransitionProvider --> Routes
  SplitTransitionProvider --> SplitTransition
  Routes --> HomeLayout
  Routes --> SiteLayout

  HomeLayout --> SuspenseHome["Suspense"]
  SuspenseHome --> PageLoaderHome["PageLoader"]
  SuspenseHome --> PageTransitionHome["PageTransition"]
  PageTransitionHome --> HomePage

  SiteLayout --> Header
  SiteLayout --> SuspenseSite["Suspense"]
  SuspenseSite --> PageLoaderSite["PageLoader"]
  SuspenseSite --> PageTransitionSite["PageTransition"]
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
  PageTransitionSite --> NotFoundPage

  App -. "поки MSW стартує" .-> PageLoaderApp["PageLoader"]

  HomePage --> HomeHero
  HomePage --> HomeBrandMarquee
  HomePage --> HomeAbout
  HomePage --> HomeFeatures
  HomePage --> HomeCollections
  HomePage --> HomeAtelier
  HomePage --> HomeFinalCta
  HomePage --> HomeFooter
  HomePage --> IntroCurtain
  IntroCurtain --> IntroScene
  IntroScene --> IntroIcons["IntroIcons (SVG)"]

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
  CheckoutPage --> EmptyState
  FormProvider --> CheckoutContactSection
  FormProvider --> CheckoutDeliverySection
  CheckoutContactSection --> CheckoutField
  CheckoutDeliverySection --> CheckoutField

  CartPage --> EmptyState
  FavoritesPage --> EmptyState

  Header --> BrandMark
  Header --> HeaderSearch
  Footer --> BrandMark
  CartDrawer --> Drawer
  MobileMenu --> Drawer
  Drawer --> DrawerHeader["Drawer.Header / Title / Close"]
  Drawer --> DrawerBody["Drawer.Body"]
  Drawer --> DrawerFooter["Drawer.Footer"]
```

## Потік даних

```mermaid
flowchart TD
  ProductsDb[("src/data/products.js")]
  Msw[("src/mocks/handlers.js<br/>MSW: GET/POST /api/*")]
  Http[("src/api/http.js<br/>fetch + VITE_API_URL / /api + ApiError")]
  ProductsApi[("src/api/products.js")]
  OrdersApi[("src/api/orders.js")]
  Showcase[("src/data/showcaseModels.js")]
  Models[("public/models/*.glb")]
  CartStore[("Zustand cartStore<br/>items, qty, persist")]
  FavStore[("Zustand favoritesStore<br/>ids, persist")]
  UiStore[("Zustand uiStore<br/>cart, menu, toast")]
  ProductsHook[("useProducts / useProduct")]
  CartDetails[("useCartDetails")]

  App[("App.jsx")] -- "useMockApi() → startMockWorker()" --> Msw
  ProductsApi --> Http
  OrdersApi --> Http
  Http -- "без VITE_API_URL" --> Msw
  Http -- "з VITE_API_URL" --> RealApi[("Реальний REST API")]
  Msw --> ProductsDb
  ProductsApi --> ProductsHook
  ProductsHook --> CatalogPage
  ProductsHook --> ProductPage
  CatalogPage --> FilterRail
  CatalogPage --> Select
  CatalogPage --> ProductCard
  Showcase --> HeroShowcase
  Models --> Hero3DScene
  ProductsDb --> HomeAbout
  ProductsDb --> HomeCollections
  ProductsDb --> FavoritesPage
  ProductsDb --> CartDetails
  CartDetails --> Header
  CartDetails --> CartDrawer
  CartDetails --> CartPage
  CartDetails --> CheckoutPage
  CartStore --> Header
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
  CheckoutPage -- createOrder --> OrdersApi
  OrdersApi -- success / error --> CheckoutPage
  CheckoutPage -- clear --> CartStore
```

## Патерн проєктування (рівень B)

Обрано **Compound Components** для `Drawer` (`src/components/Drawer.jsx`): `Drawer.Header`, `Drawer.Title`, `Drawer.Body`, `Drawer.Footer`, `Drawer.Close` спілкуються з коренем через контекст.

Патерн використано двічі: для кошика (`CartDrawer`) і мобільного меню (`MobileMenu`). Це реальна проблема, а не демонстрація:

- обом панелям потрібні однакові a11y-механіки: focus trap, Esc, блокування скролу, повернення фокуса;
- вміст панелей різний, тому монолітний `CartDrawer({ isOpen, onClose })` довелося б дублювати або роздувати пропсами;
- нативний `<dialog>` дає focus trap та інертність фону без сторонніх бібліотек.

Простий підхід із пропсами був би коротшим лише для однієї панелі. З двома панелями compound дає менше дублювання й стабільну доступність.

## Анімації та 3D

- `PageTransition` перемонтовує сторінку за `pathname` і дає м'який вхід: opacity + translateY + короткий blur. Зміна query-параметрів на каталозі не перезапускає анімацію.
- `Reveal` — поява секцій через `IntersectionObserver` із затримками; без бібліотек.
- Герой — справжня WebGL-сцена на React Three Fiber: три GLB-моделі, камера, світло, контактні тіні й OrbitControls.
- Обрана модель стоїть у центрі, дві інші — з боків/позаду, з меншим масштабом і прозорістю. Стрілки та кнопки внизу перемикають модель; панель ліворуч оновлює бренд, категорію, назву, опис і параметри.
- Клік по активній моделі або кнопка «Роздивитися в 3D» відкриває великий перегляд у нативному `<dialog>`: більший canvas, OrbitControls, опис, цитата й історія моделі. Закриття — кнопка, Esc або клік по фону.
- Модель можна обертати мишею або пальцем; у hero OrbitControls обмежений, у модальному вікні — ширший огляд і масштабування колесом.
- Освітлення — `RoomEnvironment` + spot/directional/point lights; без зовнішніх HDR-файлів. Фон — темна сцена з м’яким світловим колом і латунними кільцями, без різких прямокутних панелей.
- `Hero3DScene` і `ModelViewerModal` вантажаться окремими lazy-чанками лише на головній; GLB попередньо завантажуються, поки показується стан «Завантажуємо 3D».
- Якщо WebGL недоступний, показується текстовий fallback, а опис моделі залишається доступним у панелі.
- `prefers-reduced-motion` вимикає CSS-анімації hero, marquee та reveal; 3D-модель рухається лише з ініціативи користувача.

## 3D-моделі

- `public/models/electric-guitar.glb` — Jackson Soloist SL2Q, ~1,1 МБ;
- `public/models/hurdy-gurdy.glb` — колісна ліра, ~952 КБ;
- `public/models/yamaha-synth.glb` — синтезатор Yamaha, ~634 КБ.

Моделі надав автор проєкту у форматі **GLB (glTF 2.0)**. Перед підключенням їх оптимізовано через `gltf-transform`: текстури 4K стиснуто до 1K WebP, зайві дані прибрано, геометрію не спрощували. Масштаб, центр і нижню точку кожної моделі нормалізує `prepareModel` через `THREE.Box3`, тому різні одиниці експорту не ламають сцену.

Опис, назви, цитата й історія моделей — у `src/data/showcaseModels.js`. Джерело та ліцензію моделей потрібно зафіксувати в README перед публікацією; зараз вони позначені як надані автором проєкту.

Щоб замінити модель: поклади `.glb` у `public/models/`, онови `model`, `rotationY`, `name`, `description`, `quote`, `history` і `specs` у `showcaseModels.js`. Масштаб, центр і нижню точку код нормалізує автоматично через `THREE.Box3`; вручну підганяти одиниці експорту не потрібно.

Приклад оптимізації перед додаванням:

```bash
npx gltf-transform optimize input.glb public/models/output.glb \
  --compress false --texture-compress webp --texture-size 1024 --simplify false
```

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

Gibson Les Paul Standard і Gibson ES-335 залишені з локальними 3D-рендерами Juice: в Open Icecat немає відповідних гітар Gibson (є лише аксесуари, чохли та сторонні товари). Це зафіксовано в полі `imageSource` у `src/data/products.js`.

Редакційні фото для секцій «Ательє» та «Про N!KO» взяті з **Unsplash** і збережені локально:

| Використання  | Unsplash photo ID            | Локальний файл                         |
| ------------- | ---------------------------- | -------------------------------------- |
| Гра на гітарі | `1525201548942-d8732f6617a0` | `images/editorial/atelier-hands.webp`  |
| Студія        | `1511379938547-c1f69419868d` | `images/editorial/atelier-studio.webp` |

Ключі Pexels/Unsplash API не додаються в клієнт: усі фото завантажені локально, тож бандл не містить секретів. Якщо потрібна динамічна галерея, API варто викликати через serverless-функцію Vercel із ключем у змінних середовища.

Джерела: [icecat.biz](https://icecat.biz/), [unsplash.com](https://unsplash.com/). Торгові марки та зображення належать відповідним правовласникам; Icecat використано в межах [Open Icecat fair use](https://iceclog.com/open-icecat-fair-use-policy/), Unsplash — за [Unsplash License](https://unsplash.com/license).

## Доступність

Перевірено **axe-core 4.10.2** (рушій axe DevTools) із тегами WCAG 2.1 A/AA (16.12.2026):

| Екран                                | Порушення |
| ------------------------------------ | --------- |
| `/` (вітальна)                       | 0         |
| `/catalog` (у т.ч. відкритий Select) | 0         |
| `/catalog` (стан помилки API)        | 0         |
| `/product/:id`                       | 0         |
| `/cart`                              | 0         |
| `/checkout` (з товаром у кошику)     | 0         |
| `/favorites`                         | 0         |
| `/about`                             | 0         |
| 404                                  | 0         |
| відкритий кошик                      | 0         |
| відкрите мобільне меню               | 0         |

Lighthouse на `/` і `/catalog`: Accessibility 100, Best Practices 100, SEO 100.

Перед захистом треба окремо прогнати розширення axe DevTools у Chrome і додати скріншот у README — це вимога курсу.

## Відповідність рівням

### E — зроблено

- Компоненти й пропси, списки зі стабільними `key`.
- 12 товарів і 3D-карусель на головній: моделі, стрілки, опис і параметри.
- Анімована вітальна сторінка: інтро, банер, секції «Про магазин», «Фічі» з 3D-вітриною, колекції й ательє.
- `useEffect` для `document.title` і скролу на нову сторінку.
- Керовані поля у формі оформлення.
- ESLint і Prettier, `npm run lint` та `npm run format:check` проходять.
- Mermaid-дерево компонентів.

### D — зроблено (API через MSW)

- React Router, вкладені layout-маршрути, lazy-сторінки, маршрут `:id`, 404, `vercel.json` — є.
- API-шар: справжні `fetch`-запити в `src/api/http.js`; ендпоінти `GET /api/products`, `GET /api/products/:id`, `POST /api/orders` описані в `src/mocks/handlers.js` і перехоплюються MSW (`public/mockServiceWorker.js`). Модулі `src/api/products.js` (`getProducts`, `getProductById`) та `src/api/orders.js` (`createOrder`).
- Стани loading / error / retry для списку й деталей — `useProducts`, `useProduct`, `CatalogSkeleton`, `PageLoader`, `ErrorState`.
- Скасування запитів через `AbortController` — у `useProducts`, `useProduct` і `fetch`-клієнті (`signal`).
- Щоб працювати з реальним публічним REST API, достатньо задати `VITE_API_URL` — MSW вимкнеться, контракт ендпоінтів лишиться той самий.

### C — зроблено

- Спільний стан у Zustand (за §2 бібліотека стану замінює `useReducer`/Context).
- Власні хуки `useCartDetails`, `useCatalogFilters`, `useDocumentTitle`, `useProducts`, `useProduct`.
- Форма RHF + Zod із POST-запитом, `aria-invalid`, `aria-describedby`, серверною помилкою й success-екраном.
- axe без порушень.
- Mermaid-діаграма потоку даних.

### B — зроблено

- Zustand для кошика, обраного й UI-стану; серверні дані не дублюються в стор.
- Compound Components + обґрунтування вище.

## Що залишилося

1. Прогнати axe DevTools у Chrome на задеплоєному сайті й додати скріншот у README.
2. Додати скріншоти екранів у README.
3. Підготувати дві презентації для рівнів C/B і підготуватися до усного захисту.
4. За бажанням замінити MSW-мок на реальний публічний REST API: задати `VITE_API_URL` (див. `.env.example`), контракт `GET /products`, `GET /products/:id`, `POST /orders` уже готовий.

## Використання AI

- Дизайн-макет: Juice (генерація HTML/CSS-концепту).
- Реалізація: OpenCode з моделлю DeepSeek — каркас Vite, компоненти, стилі, валідація, перевірки. Код перевірено збіркою, ESLint, Prettier, axe-core і ручними сценаріями.
- Зображення: Open Icecat для 10 товарів, локальні рендери Juice для Gibson, редакційні фото Unsplash; обробка та складання — Sharp поза застосунком.
- 3D: моделі надані автором проєкту; оптимізація `gltf-transform`, сцена й освітлення — React Three Fiber + Drei.
