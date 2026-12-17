import { ArrowRight } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { SplitLink } from '../ui/SplitTransition';

export function HomeFinalCta() {
  return (
    <section className="home-final" aria-labelledby="home-final-title">
      <div className="home-shell">
        <Reveal className="home-final-inner">
          <span className="eyebrow">N!KO Store</span>
          <h2 id="home-final-title">Час обрати свій звук.</h2>
          <p>
            Колекція інструментів і студійного обладнання, відібраних для сцени, студії та дому.
            Приходьте слухати — або почніть з каталогу.
          </p>
          <SplitLink href="/catalog" className="btn-primary home-final-cta">
            Перейти до каталогу <ArrowRight size={16} aria-hidden="true" />
          </SplitLink>
          <p className="home-final-note">Приватний показ · Київ · за записом</p>
        </Reveal>
      </div>
    </section>
  );
}
