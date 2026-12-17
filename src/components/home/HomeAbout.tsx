import { useProducts } from '../../hooks/useProducts';
import { Reveal } from '../ui/Reveal';

export function HomeAbout() {
  const { data } = useProducts();

  const stats = [
    { value: data ? String(data.total) : '—', label: 'моделей у колекції' },
    { value: '14', label: 'днів на повернення' },
    { value: '2', label: 'роки гарантії' },
    { value: '1:1', label: 'приватна консультація' },
  ];

  return (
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
  );
}
