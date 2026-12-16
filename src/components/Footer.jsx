import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link to="/" className="brand-mark">
            <span className="brand-wordmark">
              N<span className="accent-bang">!</span>KO
            </span>
            <span className="brand-sub">STORE</span>
          </Link>
          <p className="footer-note">
            Приватний шоурум інструментів для сцени, студії та колекції.
          </p>
        </div>

        <nav className="footer-col" aria-label="Каталог">
          <h2 className="footer-heading">Каталог</h2>
          <Link to="/catalog">Усі інструменти</Link>
          <Link to={`/catalog?category=${encodeURIComponent('Гітари')}`}>Гітари</Link>
          <Link to={`/catalog?category=${encodeURIComponent('Клавішні')}`}>Клавішні</Link>
          <Link to={`/catalog?category=${encodeURIComponent('Студія')}`}>Студія</Link>
        </nav>

        <div className="footer-col">
          <h2 className="footer-heading">Шоурум</h2>
          <p>Київ, вул. Антоновича, 14</p>
          <p>Пн–Сб, 11:00–20:00</p>
          <a href="tel:+380442000000">+380 44 200 00 00</a>
          <a href="mailto:hello@niko.store">hello@niko.store</a>
        </div>

        <div className="footer-col">
          <h2 className="footer-heading">Сервіс</h2>
          <Link to="/cart">Кошик</Link>
          <Link to="/favorites">Обране</Link>
          <Link to="/about">Про ательє</Link>
          <Link to="/checkout">Оформлення</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 N!KO Store. Усі права захищено.</span>
        <span>Зроблено з любов’ю до звуку.</span>
      </div>
    </footer>
  );
}
