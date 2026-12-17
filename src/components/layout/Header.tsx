import { Suspense } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, Menu } from 'lucide-react';
import { selectCartCount, useCartStore } from '../../store/cartStore';
import { selectFavoritesCount, useFavoritesStore } from '../../store/favoritesStore';
import { selectIsCartOpen, selectIsMenuOpen, useUiStore } from '../../store/uiStore';
import { formatItems } from '../../utils/format';
import { BrandMark } from '../ui/BrandMark';
import { HeaderSearch } from './HeaderSearch';

export function Header() {
  const pathname = usePathname();
  const totalQty = useCartStore(selectCartCount);
  const favoritesCount = useFavoritesStore(selectFavoritesCount);
  const isCartOpen = useUiStore(selectIsCartOpen);
  const isMenuOpen = useUiStore(selectIsMenuOpen);
  const openCart = useUiStore((state) => state.openCart);
  const openMenu = useUiStore((state) => state.openMenu);

  const linkClass = (href: string, end = false) => {
    const isActive = end ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
    return `nav-link${isActive ? ' is-active' : ''}`;
  };

  return (
    <header className="app-header">
      <div className="header-inner">
        <BrandMark />

        <nav className="primary-nav" aria-label="Основна навігація">
          <Link href="/" className={linkClass('/', true)}>
            Головна
          </Link>
          <Link href="/catalog" className={linkClass('/catalog')}>
            Каталог
          </Link>
          <Link href={`/catalog?category=${encodeURIComponent('Гітари')}`} className="nav-link">
            Гітари
          </Link>
          <Link href={`/catalog?category=${encodeURIComponent('Клавішні')}`} className="nav-link">
            Клавішні
          </Link>
          <Link href="/about" className={linkClass('/about')}>
            Ательє
          </Link>
        </nav>

        <div className="header-actions">
          <Suspense fallback={<span className="search-inline" aria-hidden="true" />}>
            <HeaderSearch />
          </Suspense>

          <Link
            href="/favorites"
            className="icon-btn favorites-link"
            aria-label={favoritesCount ? `Обране, ${formatItems(favoritesCount)}` : 'Обране'}
          >
            <Heart size={18} aria-hidden="true" />
            <span className={`fav-dot${favoritesCount ? ' is-visible' : ''}`} aria-hidden="true" />
          </Link>

          <button
            type="button"
            className="cart-trigger"
            onClick={openCart}
            aria-haspopup="dialog"
            aria-expanded={isCartOpen}
          >
            <span className="cart-badge">{totalQty}</span>
            <span>Кошик</span>
          </button>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={openMenu}
            aria-label="Відкрити меню"
            aria-haspopup="dialog"
            aria-expanded={isMenuOpen}
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
