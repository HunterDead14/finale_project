import { useCallback, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, ArrowUpRight, Heart, KeyRound, Search, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IntroCurtain } from '../components/home/IntroCurtain';
import { HeroShowcase } from '../components/home/HeroShowcase';
import { Reveal } from '../components/Reveal';
import { SplitLink } from '../components/SplitTransition';
import { categoryCounts, products } from '../data/products';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { prefersReducedMotion } from '../utils/motion';
import { formatModels } from '../utils/format';

const collections = [
  {
    title: 'Гітари',
    category: 'Гітари',
    note: 'Санберст, реінкарнація 60-х',
    image: '/images/collections/collection-guitars.webp',
    imageAlt: 'Ряд електрогітар на стіні музичної крамниці',
    position: '50% 44%',
  },
  {
    title: 'Клавішні',
    category: 'Клавішні',
    note: 'Сценічні та студійні клавіші',
    image: '/images/collections/collection-keys.webp',
    imageAlt: 'Руки музиканта на клавішах синтезатора',
    position: '50% 50%',
  },
  {
    title: 'Студія',
    category: 'Студія',
    note: 'Монітори, мікрофони, запис',
    image: '/images/collections/collection-studio.webp',
    imageAlt: 'Пульт звукозаписної студії з моніторами та гітарами на стіні',
    position: '50% 50%',
  },
];

const stats = [
  { value: String(products.length), label: 'моделей у колекції' },
  { value: '14', label: 'днів на повернення' },
  { value: '2', label: 'роки гарантії' },
  { value: '1:1', label: 'приватна консультація' },
];

const features = [
  {
    num: '02',
    icon: Search,
    title: 'Каталог, який слухає',
    text: 'Пошук, фільтри за категорією, брендом, ціною та наявністю, сортування. Стан фільтрів зберігається в URL — добіркою можна поділитися.',
  },
  {
    num: '03',
    icon: Heart,
    title: 'Обране і кошик',
    text: 'Зберігайте сподобане й повертайтеся пізніше. Кошик пам’ятає ваш вибір після перезавантаження сторінки.',
  },
  {
    num: '04',
    icon: KeyRound,
    title: 'Приватний показ',
    text: 'Шоурум у Києві за записом: без черг і поспіху, консультація 1:1 та достатньо часу, щоб почути інструмент.',
  },
  {
    num: '05',
    icon: Truck,
    title: 'Сервіс і доставка',
    text: 'Налаштування перед видачею, Нова пошта за 1–2 дні, 14 днів на повернення та 2 роки гарантії.',
  },
];

const brands = ['FENDER', 'GIBSON', 'YAMAHA', 'NEUMANN', 'LUDWIG', 'ROLAND', 'BOSS', 'AKG'];
const MARQUEE_COPIES = 6;
const marqueeItems = [0, 1].flatMap((half) =>
  Array.from({ length: MARQUEE_COPIES }, (_, copy) =>
    brands.map((brand) => ({
      key: `${half}-${copy}-${brand}`,
      brand,
      decorative: half > 0 || copy > 0,
    })),
  ).flat(),
);

const noop = () => {};

export default function HomePage({ shouldPlayIntro = false, onIntroSeen = noop }) {
  useDocumentTitle('Музичні інструменти та студійне обладнання');
  const [introActive, setIntroActive] = useState(
    () => Boolean(shouldPlayIntro) && !prefersReducedMotion(),
  );

  const handleIntroDone = useCallback(() => {
    setIntroActive(false);
    onIntroSeen();
  }, [onIntroSeen]);

  return (
    <div className={`home${introActive ? '' : ' is-ready'}`} inert={introActive}>
      <section className="home-hero" aria-labelledby="home-hero-title">
        <div className="home-hero-stage">
          <span className="eyebrow home-hero-eyebrow">N!KO Store · Київ</span>

          <h1 className="home-hero-title" id="home-hero-title">
            <span className="home-hero-title-mask">
              <span className="home-hero-title-line">Тиша. Час</span>
            </span>
            <span className="home-hero-title-mask">
              <span className="home-hero-title-line home-hero-title-line--accent">
                обрати свій звук.
              </span>
            </span>
          </h1>

          <figure className="home-hero-guitar">
            <img
              src="/images/hero/hero-telecaster-cutout.webp"
              alt="Електрогітара Fender Vintera II ’50s Telecaster у натуральному покритті"
              fetchPriority="high"
              decoding="async"
            />
          </figure>

          <p className="home-hero-model">Fender Vintera II ’50s Telecaster</p>
        </div>
      </section>

      <div className="brand-marquee" role="group" aria-label="Бренди в колекції">
        <div className="marquee-track">
          {marqueeItems.map((item) => (
            <span
              className="marquee-item"
              key={item.key}
              aria-hidden={item.decorative ? 'true' : undefined}
            >
              {item.brand}
              <i aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      <section className="home-about" id="about" aria-labelledby="about-title">
        <div className="home-shell">
          <Reveal className="home-about-top">
            <div className="home-about-lead">
              <span className="eyebrow home-eyebrow--ink">Про магазин</span>
              <h2 id="about-title" className="home-about-title">
                Магазин, де інструмент обирає музиканта.
              </h2>
            </div>
            <div className="home-about-copy">
              <p>
                N!KO Store — невеликий шоурум і онлайн-колекція для музикантів, продюсерів і
                колекціонерів. Ми відбираємо інструменти, які переживуть не один альбом, перевіряємо
                кожен екземпляр і допомагаємо знайти звук, а не просто купити річ.
              </p>
              <p>
                Тут небагато позицій — але кожну ми готові відстоювати перед вами і вашим звуком.
              </p>
            </div>
          </Reveal>

          <Reveal className="home-about-stats" delay={120}>
            {stats.map((stat) => (
              <div className="home-about-stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="home-features" id="features" aria-labelledby="features-title">
        <div className="home-shell">
          <Reveal className="home-section-head">
            <div>
              <span className="eyebrow">Фічі</span>
              <h2 id="features-title">Більше, ніж полиця з товарами</h2>
            </div>
          </Reveal>

          <div className="home-bento">
            <Reveal className="home-bento-3d">
              <article className="feature-3d">
                <header className="feature-3d-head">
                  <span className="feature-num">01</span>
                  <div>
                    <h3>3D-вітрина</h3>
                    <p>
                      Три інструменти, які варто розгледіти зблизька: обертайте модель, міняйте
                      експонат і відкривайте великий огляд.
                    </p>
                  </div>
                </header>
                <HeroShowcase ready={!introActive} />
              </article>
            </Reveal>

            <div className="home-bento-side">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <Reveal key={feature.title} delay={80 + index * 70}>
                    <article className="feature-card">
                      <div className="feature-card-top">
                        <span className="feature-card-num">{feature.num}</span>
                        <Icon size={20} aria-hidden="true" />
                      </div>
                      <h3>{feature.title}</h3>
                      <p>{feature.text}</p>
                      <ArrowRight className="feature-card-arrow" size={18} aria-hidden="true" />
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="home-collections" id="collections" aria-labelledby="collections-title">
        <div className="home-shell">
          <Reveal className="home-section-head">
            <div>
              <span className="eyebrow">Колекції</span>
              <h2 id="collections-title">Оберіть свій звук</h2>
            </div>
          </Reveal>

          <div className="collection-grid">
            {collections.map((collection, index) => (
              <Reveal key={collection.title} delay={index * 90}>
                <SplitLink
                  to={`/catalog?category=${encodeURIComponent(collection.category)}`}
                  className="collection-card"
                >
                  <img
                    src={collection.image}
                    alt={collection.imageAlt}
                    loading="lazy"
                    decoding="async"
                    style={{ '--collection-position': collection.position }}
                  />
                  <span className="collection-index" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <span className="collection-body">
                    <span className="collection-count">
                      {formatModels(categoryCounts[collection.category])}
                    </span>
                    <span className="collection-title">{collection.title}</span>
                    <span className="collection-note">{collection.note}</span>
                  </span>
                  <ArrowUpRight className="collection-arrow" size={20} aria-hidden="true" />
                </SplitLink>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="home-atelier" aria-labelledby="atelier-title">
        <div className="home-shell home-atelier-grid">
          <Reveal className="home-atelier-media">
            <figure>
              <img
                src="/images/editorial/atelier-studio.webp"
                alt="Студія N!KO з гітарами, клавішними та студійним мікрофоном"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Фото: Unsplash</figcaption>
            </figure>
          </Reveal>

          <Reveal className="home-atelier-copy" delay={120}>
            <span className="eyebrow">Ательє</span>
            <h2 id="atelier-title" className="home-atelier-quote">
              «Інструмент — це не річ. Це продовження руки.»
            </h2>
            <p>
              N!KO — це шоурум, де можна затриматися, послухати інструмент і обрати свій звук без
              поспіху. Приватний показ — за записом.
            </p>
            <Link to="/about" className="btn-secondary">
              Історія ательє
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="home-final" aria-labelledby="home-final-title">
        <div className="home-shell">
          <Reveal className="home-final-inner">
            <span className="eyebrow">N!KO Store</span>
            <h2 id="home-final-title">Час обрати свій звук.</h2>
            <p>
              Колекція інструментів і студійного обладнання, відібраних для сцени, студії та дому.
              Приходьте слухати — або почніть з каталогу.
            </p>
            <SplitLink to="/catalog" className="btn-primary home-final-cta">
              Перейти до каталогу <ArrowRight size={16} aria-hidden="true" />
            </SplitLink>
            <p className="home-final-note">Приватний показ · Київ · за записом</p>
          </Reveal>
        </div>
      </section>

      <footer className="home-footer">
        <div className="home-shell">
          <span>© N!KO Store · Київ</span>
        </div>
      </footer>

      {introActive && createPortal(<IntroCurtain onDone={handleIntroDone} />, document.body)}
    </div>
  );
}
