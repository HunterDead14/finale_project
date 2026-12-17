import Link from 'next/link';
import { Drawer } from '../ui/Drawer';
import { selectIsMenuOpen, useUiStore } from '../../store/uiStore';

export function MobileMenu() {
  const isOpen = useUiStore(selectIsMenuOpen);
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
          <Link href="/" onClick={closeMenu}>
            Головна
          </Link>
          <Link href="/catalog" onClick={closeMenu}>
            Каталог
          </Link>
          <Link href={`/catalog?category=${encodeURIComponent('Гітари')}`} onClick={closeMenu}>
            Гітари
          </Link>
          <Link href={`/catalog?category=${encodeURIComponent('Клавішні')}`} onClick={closeMenu}>
            Клавішні
          </Link>
          <Link href="/favorites" onClick={closeMenu}>
            Обране
          </Link>
          <Link href="/about" onClick={closeMenu}>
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
