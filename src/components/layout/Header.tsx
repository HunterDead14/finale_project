import { Heart, Menu } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useCartStore } from '../../store/cartStore';
import { useFavoritesStore } from '../../store/favoritesStore';
import { useLoyaltyStore } from '../../store/loyaltyStore';
import { useUiStore } from '../../store/uiStore';
import { formatItems, formatPrice } from '../../utils/format';
import { BrandMark } from '../ui/BrandMark';
import { HeaderSearch } from './HeaderSearch';

export function Header() {
  const totalQty = useCartStore((state) => state.items.reduce((sum, item) => sum + item.qty, 0));
  const favoritesCount = useFavoritesStore((state) => state.ids.length);
  const bonusBalance = useLoyaltyStore((state) => state.balance);
  const isCartOpen = useUiStore((state) => state.isCartOpen);
  const isMenuOpen = useUiStore((state) => state.isMenuOpen);
  const openCart = useUiStore((state) => state.openCart);
  const openMenu = useUiStore((state) => state.openMenu);

  return (
    <header className="app-header">
      <div className="header-inner">
        <BrandMark />

        <nav className="primary-nav" aria-label="Основна навігація">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
          >
            Головна
          </NavLink>
          <NavLink
            to="/catalog"
            className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
          >
            Каталог
          </NavLink>
          <Link to={`/catalog?category=${encodeURIComponent('Гітари')}`} className="nav-link">
            Гітари
          </Link>
          <Link to={`/catalog?category=${encodeURIComponent('Клавішні')}`} className="nav-link">
            Клавішні
          </Link>
          <NavLink
            to="/loyalty"
            className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
          >
            Клуб
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
          >
            Ательє
          </NavLink>
        </nav>

        <div className="header-actions">
          <HeaderSearch />

          <Link
            to="/loyalty"
            className="bonus-link"
            aria-label={`N!KO Club, бонусів: ${formatPrice(bonusBalance)}`}
          >
            <span className="bonus-link-label">Бонуси</span>
            <strong>{formatPrice(bonusBalance)}</strong>
          </Link>

          <Link
            to="/favorites"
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
