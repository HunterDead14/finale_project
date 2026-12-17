import { ArrowRight, Heart, KeyRound, Search, Truck } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { HeroShowcase } from './HeroShowcase';

const FEATURES = [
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

interface HomeFeaturesProps {
  ready?: boolean;
}

export function HomeFeatures({ ready = true }: HomeFeaturesProps) {
  return (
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
              <HeroShowcase ready={ready} />
            </article>
          </Reveal>

          <div className="home-bento-side">
            {FEATURES.map((feature, index) => {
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
  );
}
