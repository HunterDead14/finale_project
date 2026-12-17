import { Link } from 'react-router-dom';
import { Reveal } from '../ui/Reveal';

export function HomeAtelier() {
  return (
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
  );
}
