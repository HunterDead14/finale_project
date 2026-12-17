import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function AboutPage() {
  useDocumentTitle('Ательє');

  return (
    <div className="page-shell about-page">
      <nav className="breadcrumbs" aria-label="Навігаційний ланцюжок">
        <Link to="/catalog">Колекція</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Ательє</span>
      </nav>

      <div className="about-hero">
        <div className="about-copy">
          <span className="eyebrow">N!KO Atelier · Київ</span>
          <h1 className="about-title">
            Ми не продаємо інструменти. Ми передаємо їх у руки тим, хто знає, що з ними робити.
          </h1>
          <p className="about-lead">
            N!KO Store — невеликий шоурум і онлайн-колекція для музикантів, продюсерів і
            колекціонерів. Ми відбираємо інструменти, які переживуть не один альбом, і перевіряємо
            кожен екземпляр перед тим, як він потрапить до вас.
          </p>
          <Link to="/catalog" className="btn-primary">
            До колекції
          </Link>
        </div>

        <figure className="about-media">
          <img
            src="/images/editorial/atelier-hands.webp"
            alt="Музикант грає на акустичній гітарі"
            decoding="async"
          />
          <figcaption>N!KO · фото: Unsplash</figcaption>
        </figure>
      </div>

      <blockquote className="about-quote">
        «Інструмент — це не річ. Це продовження руки.»
      </blockquote>

      <section className="about-values" aria-labelledby="values-title">
        <div className="section-head">
          <span className="eyebrow">Принципи</span>
          <h2 id="values-title" className="section-title">
            Як ми працюємо
          </h2>
        </div>
        <div className="values-grid">
          <article className="value-card">
            <span className="value-index">01</span>
            <h3>Відбір</h3>
            <p>
              Ми беремо не все. Кожен інструмент проходить перевірку звуку, електроніки та
              геометрії, перш ніж з’явитися в колекції.
            </p>
          </article>
          <article className="value-card">
            <span className="value-index">02</span>
            <h3>Приватний показ</h3>
            <p>
              У шоурумі можна грати без поспіху. Запишіться на зустріч — ми підготуємо інструменти,
              які вам цікаві.
            </p>
          </article>
          <article className="value-card">
            <span className="value-index">03</span>
            <h3>Сервіс</h3>
            <p>
              Допомагаємо з налаштуванням, підбором обладнання та подальшим сервісом. Не зникаємо
              після покупки.
            </p>
          </article>
        </div>
      </section>

      <section className="about-contact" aria-labelledby="contact-title">
        <div>
          <span className="eyebrow">Контакти</span>
          <h2 id="contact-title" className="section-title">
            Завітайте до ательє
          </h2>
          <p>Київ, вул. Антоновича, 14 · Пн–Сб, 11:00–20:00</p>
        </div>
        <div className="about-contact-actions">
          <a href="tel:+380442000000" className="btn-secondary">
            +380 44 200 00 00
          </a>
          <a href="mailto:hello@niko.store" className="text-link">
            hello@niko.store
          </a>
        </div>
      </section>
    </div>
  );
}
