# AGENTS.md

## Проєкт

**N!KO Store** — інтернет-магазин музичних інструментів і студійного обладнання. Це фінальний проєкт з дисципліни «Розробка вебзастосунків на React».

- **Цільовий рівень:** B (83–90 балів). Рівні накопичувальні: E → D → C → B.
- **Стек:** Vite 8, React 19, React Router 7, Zustand 5, React Hook Form 7, Zod 4, Lucide React, CSS.
- **Мова UI:** українська. Валюта — `₴`. Тон — спокійний, впевнений, без окликів і хайпу.
- **Node.js:** 24 LTS, npm 11.
- **Репозиторій:** окремий, не `react-labs`. Деплой — Vercel.

Дизайн — «Stage Noir / N!KO Atelier»: чорний лак, слонова кістка, шампань-латунь, оксблад. Макет згенеровано в Juice, фронтенд реалізовано вручну.

## Поточний стан

Фронтенд працює: вітальна сторінка з 3D-героєм і перемикачем товарів, 12 товарів у каталозі, картка товару, кошик, оформлення, обране, ательє, 404, мобільне меню. Є Zustand, Compound Components, RHF + Zod, page transitions, reveal-анімації, axe без порушень.

**Ще не закрито для рівня B:**

1. Публічний REST API. Каталог бере дані з `src/data/products.js`, `src/api/orders.js` — імітація POST.
2. Стани loading / error / retry та скасування запитів (`AbortController`).
3. Деплой на Vercel.
4. Скріншот перевірки axe DevTools у README.
5. Дві презентації за темами лекцій.

Не заявляй рівень B завершеним, поки ці пункти не виконані.

## Команди

```bash
npm run dev          # http://localhost:5173
npm run lint         # ESLint
npm run format       # Prettier --write
npm run format:check # Prettier --check
npm run build        # production build у dist/
npm run preview      # перегляд збірки
```

Після будь-якої зміни коду обов’язково запусти `npm run lint`, `npm run format:check` і `npm run build`. У звіті вкажи результат кожної команди. Не вигадуй перевірки, яких не запускав.

## Структура

- `src/main.jsx` — точка входу, `BrowserRouter`.
- `src/App.jsx` — маршрути, layout, глобальні панелі.
- `src/pages/` — `HomePage`, `CatalogPage`, `ProductPage`, `CartPage`, `CheckoutPage`, `FavoritesPage`, `AboutPage`, `NotFoundPage`.
- `src/components/` — `Header`, `Footer`, `CartDrawer`, `MobileMenu`, `Drawer`, `PageTransition`, `Reveal`, `ProductCard`, `FilterRail`, `ActiveFilters`, `EmptyState`, `QuantityStepper`, `Toast`.
- `src/components/home/HeroShowcase.jsx` — hero-карусель: стрілки, nav, панель опису, відкриття modal.
- `src/components/home/Hero3DScene.jsx` — WebGL-сцена: Canvas, моделі, світло, OrbitControls, fallback.
- `src/components/home/modelUtils.js` — нормалізація GLB через `Box3`, матеріали й масштаб.
- `src/components/home/StudioRig.jsx` — `RoomEnvironment` + PMREM для PBR-світла.
- `src/components/home/ModelViewerModal.jsx` / `ModelViewerScene.jsx` — великий 3D-перегляд із цитатою та історією.
- `src/store/` — `cartStore`, `favoritesStore`, `uiStore` (Zustand + `persist`).
- `src/hooks/` — `useCartDetails`, `useCatalogFilters`, `useDocumentTitle`, `useScrollToTop`.
- `src/api/` — модуль запитів. Зараз `orders.js` (імітація).
- `src/data/products.js` — тимчасовий локальний каталог на 12 товарів.
- `src/data/showcaseModels.js` — три 3D-моделі hero: назви, описи, цитати, історія, GLB, орієнтація.
- `src/data/reviews.js` — демонстраційні відгуки для вітальної.
- `src/utils/format.js` — `formatPrice`, `formatModels`, `formatItems`.
- `src/styles/` — `tokens.css`, `layout.css`, `catalog.css`, `drawer.css`, `pages.css`, `home.css`.
- `public/images/products/` — локальні 3D-рендери та фото Open Icecat.
- `public/images/editorial/` — локальні редакційні фото Unsplash.
- `public/models/` — три GLB-моделі hero: `electric-guitar.glb` (Jackson Soloist), `hurdy-gurdy.glb`, `yamaha-synth.glb`.
- `vercel.json` — rewrite для SPA.
- `README.md` — обов’язковий звіт для курсу.

## Дизайн-система

- Токени — тільки в `src/styles/tokens.css`. Не хардкодь кольори у компонентах.
- Основні кольори: `--bg #0A0A0B`, `--ivory #F3EEE4`, `--gold #C9A96E`, `--oxblood #4B1E24`.
- На кремовому фоні золото — лише для волосяних ліній. Текст — `--bg` або `--gold-ink`. Не використовуй `--gold` для дрібного тексту на світлому.
- Шрифти: `Cormorant Garamond` — заголовки й ціни; `Manrope` — UI. Не додавай нові шрифти без причини.
- Радіуси — 0–2px. Тіні — м’які, тільки під 3D-об’єктами.
- Сітка: максимум 1280px, 8px шкала, 12 колонок.
- Не додавай неон, фіолетові градієнти, glassmorphism, мармур, «крипто»-3D та декоративні блоби.
- 3D-контент — це інструменти, а не UI-прикраси. Справжній WebGL є лише в hero; на інших сторінках — фото товарів.
- Hero-карусель має три моделі з `src/data/showcaseModels.js`: обрана в центрі, інші з боків/позаду. Не додавай модель без запису в цьому файлі.
- Панель hero оновлюється разом із моделлю: brand, category, name, priceLabel, description, specs. Не залишай статичні підписи під 3D.
- Клік по активній моделі або кнопка «Роздивитися в 3D» має відкривати великий перегляд; side-модель — перемикати активну.
- Великий перегляд — нативний `<dialog>`: focus trap, Esc, блокування скролу, кнопка закриття. Усередині — більший canvas, цитата, історія й параметри з `showcaseModels`.
- Стрілки та кнопки моделей — доступні кнопки з `aria-label`/`aria-pressed`; модель обертається OrbitControls, а не свайпом усього слайдера.
- Зображення товарів — локальні файли в `public/images/products/`. Не гарячі посилання на `tryjuice.ai`, `icecat.biz`, Unsplash/Pexels та інші зовнішні URL.
- Частина фото — з Open Icecat, оброблені у 4:5 WebP на темному полотні; Gibson-моделі — локальні рендери Juice, бо в Icecat немає цих гітар. Джерело кожної позиції — у полі `imageSource` (`src/data/products.js`) і в README. Не змінюй модель або фото без оновлення цих даних.
- Редакційні фото — локальні WebP з Unsplash, з підписом у README/інтерфейсі. Pexels/Unsplash API не викликай у клієнті: їхні ключі не мають потрапляти в бандл. Якщо додаєш нові фото — завантаж і оброби локально.
- 3D-моделі — GLB (glTF 2.0), локальні в `public/models/`; не гарячі посилання. Перед додаванням стискай через `gltf-transform` (1K textures, без зайвих даних) і перевіряй розмір/орієнтацію.
- Зберігай контрастність: перевіряй axe після змін кольорів або тексту.

### Анімації та 3D

- `PageTransition` (`src/components/PageTransition.jsx`) перемонтовує сторінку за `pathname` і дає fade + translate + blur. Не перезапускай анімацію на зміну query-параметрів каталогу.
- `Reveal` (`src/components/Reveal.jsx`) — поява секцій через `IntersectionObserver` із `--reveal-delay`. Не додавай framer-motion або іншу анімаційну бібліотеку без узгодження.
- 3D-герой — справжній WebGL на React Three Fiber. Моделі й великий перегляд вантажаться окремими lazy-чанками лише на головній.
- Не додавай нові 3D-бібліотеки понад `three`, `@react-three/fiber`, `@react-three/drei` без узгодження. Не переписуй сцену на CSS-імітацію.
- Моделі нормалізуй через `THREE.Box3` (центр, низ, масштаб), а не хардкодь scale під конкретний експорт. Спільна логіка — `modelUtils.js`.
- Карусель: активна модель у центрі, дві інші — з боків/позаду, з меншим масштабом і прозорістю. Позиції/масштаб анімуються плавно; стрілки змінюють `activeIndex`.
- OrbitControls — для огляду активної моделі; у hero обмежуй polar/azimuth і не вмикай zoom, щоб не ламати скрол. У модальному вікні zoom дозволений.
- Світло — `RoomEnvironment` + PMREM (`StudioRig.jsx`) і звичайні spot/directional/point lights; не тягни зовнішні HDR. Не повертай важкий фоновий прямокутник: сцена має м’яко розчинятися в темному фоні.
- GLB оптимізуй `gltf-transform` до 1K WebP-текстур; перевіряй, що файл відкривається у браузері й не тягне 4K PNG.
- Завжди лишай fallback: якщо WebGL недоступний — текст/постер, а опис моделі в панелі має бути доступним.
- Клік по моделі та кнопка «Роздивитися в 3D» ведуть в один modal; не дублюй окрему логіку для кожного входу.
- Поважай `prefers-reduced-motion`: CSS-анімації hero, marquee, reveal і page transition мають вимикатися. 3D-модель не рухається сама.
- Не додавай анімацію заради анімації: кожен рух — 400–900ms, `--ease-atelier`, без bounce і scroll-jacking.

## React та архітектура

- Тільки функціональні компоненти й хуки. Жодних класів.
- Дотримуйся Rules of Hooks: хуки — на верхньому рівні, до будь-яких early return.
- Не копіюй похідні значення в state через `useEffect`. Обчислюй під час рендеру або в хуках.
- Списки — зі стабільним `key` з даних, не з індексу.
- Пропси читай деструктуризацією.
- Семантичний HTML: `<button>` для дій, `<a>`/`Link` для навігації, `<label>` для кожного поля, `alt` для змістовних зображень.
- Не використовуй `dangerouslySetInnerHTML`.
- Не додавай `eslint-disable` і не вимикай правила. Виправляй причину.
- Не повертай `setState` всередині `useEffect` для синхронізації стану. Для reset використовуй `key` на компоненті (як у `ProductPage`).
- `useDocumentTitle` викликай на кожній сторінці. `useScrollToTop` — в `App`.

### Стан

- **Клієнтський стан** — Zustand: кошик, обране, UI (панелі, toast).
- **Серверні дані** — не дублюй у Zustand. Вони живуть в API-модулі та хуках запитів.
- Кошик зберігає `{ id, qty }`, а не повний об’єкт товару. Похідні позиції й суму дає `useCartDetails`.
- Фільтри каталогу — джерело істини в URL (`useSearchParams`). Не переноси їх у Zustand і не дублюй у локальному стані.
- Не створюй новий глобальний store без реальної потреби з різних гілок дерева.

### Патерн рівня B

- `src/components/Drawer.jsx` — **Compound Components** на контексті й нативному `<dialog>`.
- Використовується двічі: `CartDrawer` і `MobileMenu`.
- Не замінюй нативний `<dialog>` на div-модалку без focus trap. Не додавай `focus-trap-react` чи іншу бібліотеку без узгодження.
- Зберігай `aria-labelledby`, Esc, блокування скролу, повернення фокуса й закриття по кліку на backdrop.
- HOC і render props не використовуй як «патерн для оцінки» — вони не рахуються.

### Форми та доступність

- Форма оформлення — React Hook Form + Zod. Не замінюй на ручну валідацію.
- Зберігай `aria-invalid`, `aria-describedby`, `role="alert"` для помилок, фокус на першій помилці, банер серверної помилки.
- Кожне поле має видимий `<label>`. Placeholder не замінює label.
- Кнопки-іконки — з `aria-label`. Стани — з `aria-pressed` / `aria-expanded`.
- Після змін UI проганяй axe-core (WCAG 2.1 A/AA) і Lighthouse. Ціль — 0 порушень.
- Основний сценарій має проходити клавіатурою: skip-link, Tab, Enter, Esc.

## API

Поточний каталог локальний, але для B потрібен **публічний REST API** з можливістю запису.

Коли підключаєш API:

1. Створи `src/api/products.js` з `getProducts({ signal })` і `getProductById(id, { signal })`.
2. Перенеси запити в хуки `useProducts` / `useProduct` зі станами `idle | loading | success | error`, retry і `AbortController`.
3. Додай skeleton, error-блок із кнопкою повтору та empty state.
4. Не роби `fetch` всередині компонентів.
5. Використовуй `VITE_API_URL`. Пам’ятай: усі `VITE_*` потрапляють у публічний бандл, секретів там бути не може.
6. Оновлюй `README.md` і додай `.env.example`, якщо з’являється змінна.
7. Не використовуй API лише для читання — для B потрібен сценарій запису (замовлення або створення сутності).

Поки API не підключено, не називай рівень D закритим.

## Контент

- Усі тексти — українською, без lorem ipsum.
- Ціни — через `formatPrice`, кількість — через `formatModels` / `formatItems`.
- Не додавай нефункціональні контроли (фейкові «360°», вибір покриття, який нічого не змінює). Або реалізуй, або не показуй.
- Назви інструментів і характеристики — реалістичні, без вигаданих брендів.
- Тон: «Тиша. Час обрати свій звук.», «Ця сторінка зійшла зі сцени.» — коротко, спокійно, без «!!».

## Залежності та конфіги

- Не додавай, не видаляй і не оновлюй npm-пакети без узгодження. Поясни, навіщо пакет.
- Не змінюй `eslint.config.js`, `.prettierrc.json`, `vite.config.js` і скрипти `package.json`, якщо задача не про них.
- Не запускай `npm audit fix --force`.
- Не переводь проєкт на TypeScript без окремого рішення. Для B достатньо JS; для A — це окремий етап.
- Не додавай CSS-фреймворк або UI-kit без узгодження.
- Не коміть `node_modules`, `dist`, `.env.local`.

## Перевірки

Мінімум перед завершенням задачі:

```bash
npm run lint
npm run format:check
npm run build
```

Додатково для UI-змін:

- відкрий `http://localhost:5173/` і `http://localhost:5173/catalog`, перевір десктоп + 390px;
- вітальна: 3D-герой, поява секцій, послуги, відгуки, CTA;
- 3D-карусель: 3 моделі (Jackson, ліра, синтез), стрілки/кнопки, зміна назви/опису/параметрів;
- 3D-огляд: OrbitControls обертає активну модель; side-моделі видно з боків/позаду;
- клік по моделі та кнопка «Роздивитися в 3D» відкривають modal з великим canvas, цитатою й історією; Esc/кнопка/фон закривають;
- каталог: 12 товарів, лічильники категорій 6/4/2;
- переходи між сторінками: fade/translate, без блимання й втрати скролу;
- `prefers-reduced-motion`: анімації вимкнені;
- фільтри, пошук, сортування;
- додавання в кошик, зміна кількості, перехід у checkout;
- валідація форми (порожня й валідна), success;
- обране після перезавантаження;
- 404;
- відкриття/закриття кошика й мобільного меню з клавіатури;
- axe-core: 0 порушень;
- консоль браузера: без помилок.

## Git, деплой і README

- Проєкт — окремий репозиторій, не всередині `react-labs`.
- Роби коміт після завершення кожного рівня. Історія комітів показує ріст застосунку.
- Vercel: `vercel.json` уже є; після деплою впиши URL у README.
- `README.md` має містити:
  - що робить застосунок і заявлений рівень;
  - як запустити;
  - адресу на Vercel;
  - дерево компонентів (E) і потік даних (C) у Mermaid;
  - результат axe (C);
  - обґрунтування патерну (B);
  - вимірювання Profiler «до/після» (A, якщо ціль A);
  - підсумок за рівнями;
  - використання AI: яким інструментом і для чого.
- Для B потрібні дві презентації. Нагадуй про це, якщо людина планує захист.

## Як працювати

1. Прочитай релевантні файли перед редагуванням.
2. Склади список файлів, які зміниш.
3. Змінюй мінімально й не чіпай сусідні рівні та стилі без причини.
4. Після змін — короткий звіт: що змінено, які перевірки запущено, що лишилося.
5. Не вигадуй результати тестів, axe, Lighthouse чи деплою.

## Визначення готовності для B

- [x] E: компоненти, пропси, `useState`/`useEffect`, список з `key`, керована форма.
- [x] E: `npm run lint` і `npm run format:check` проходять.
- [x] D: маршрути, `:id`, 404, `vercel.json`.
- [ ] D: публічний REST API, список + деталі.
- [ ] D: loading / error + retry / empty.
- [ ] D: скасування запитів через `AbortController`.
- [x] C: спільний стан (Zustand замінює Context за §2).
- [x] C: власний хук, що прибирає реальне дублювання.
- [x] C: RHF + Zod, POST, `aria-invalid`, `aria-describedby`, success/error.
- [x] C: axe без порушень на всіх маршрутах.
- [x] C: Mermaid-діаграма потоку даних у README.
- [x] B: Zustand для клієнтського стану.
- [x] B: обґрунтований патерн (Compound Components) + розділ у README.
- [ ] Деплой на Vercel.
- [ ] README із усіма обов’язковими розділами (каркас є; бракує Vercel URL і скріншота axe).
- [ ] Дві презентації.
- [ ] Усний захист і зміна коду наживо.
