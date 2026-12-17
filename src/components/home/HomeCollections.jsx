import { ArrowUpRight } from 'lucide-react';
import { categoryCounts } from '../../data/products';
import { formatModels } from '../../utils/format';
import { Reveal } from '../Reveal';
import { SplitLink } from '../SplitTransition';

const COLLECTIONS = [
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

export function HomeCollections() {
  return (
    <section className="home-collections" id="collections" aria-labelledby="collections-title">
      <div className="home-shell">
        <Reveal className="home-section-head">
          <div>
            <span className="eyebrow">Колекції</span>
            <h2 id="collections-title">Оберіть свій звук</h2>
          </div>
        </Reveal>

        <div className="collection-grid">
          {COLLECTIONS.map((collection, index) => (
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
  );
}
