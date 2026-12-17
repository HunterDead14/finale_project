import { Link } from 'react-router-dom';
import { Drawer } from '../ui/Drawer';
import { useUiStore } from '../../store/uiStore';

export function MobileMenu() {
  const isOpen = useUiStore((state) => state.isMenuOpen);
  const closeMenu = useUiStore((state) => state.closeMenu);

  return (
    <Drawer
      open={isOpen}
      onClose={closeMenu}
      labelledBy="mobile-menu-title"
      className="mobile-drawer"
    >
      <Drawer.Header>
        <Drawer.Title id="mobile-menu-title">Меню</Drawer.Title>
        <Drawer.Close />
      </Drawer.Header>

      <Drawer.Body>
        <nav className="mobile-nav" aria-label="Мобільна навігація">
          <Link to="/" onClick={closeMenu}>
            Головна
          </Link>
          <Link to="/catalog" onClick={closeMenu}>
            Каталог
          </Link>
          <Link to={`/catalog?category=${encodeURIComponent('Гітари')}`} onClick={closeMenu}>
            Гітари
          </Link>
          <Link to={`/catalog?category=${encodeURIComponent('Клавішні')}`} onClick={closeMenu}>
            Клавішні
          </Link>
          <Link to="/favorites" onClick={closeMenu}>
            Обране
          </Link>
          <Link to="/loyalty" onClick={closeMenu}>
            N!KO Club
          </Link>
          <Link to="/about" onClick={closeMenu}>
            Ательє
          </Link>
        </nav>

        <div className="mobile-menu-contact">
          <span className="mobile-menu-label">Шоурум</span>
          <p>Київ, вул. Антоновича, 14</p>
          <a href="tel:+380442000000">+380 44 200 00 00</a>
          <a href="mailto:hello@niko.store">hello@niko.store</a>
        </div>
      </Drawer.Body>
    </Drawer>
  );
}
