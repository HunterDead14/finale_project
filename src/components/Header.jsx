import { Heart, Menu, Search } from 'lucide-react';
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useCartDetails } from '../hooks/useCartDetails';
import { useFavoritesStore } from '../store/favoritesStore';
import { useUiStore } from '../store/uiStore';
import { formatItems } from '../utils/format';

function HeaderSearch() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const isCatalog = location.pathname === '/catalog';
  const value = isCatalog ? (searchParams.get('q') ?? '') : '';

  const handleChange = (event) => {
    const next = new URLSearchParams(isCatalog ? searchParams : undefined);
    const value = event.target.value;

    if (value) next.set('q', value);
    else next.delete('q');

    navigate({ pathname: '/catalog', search: next.toString() }, { replace: isCatalog });
  };

  return (
    <label className="search-inline">
      <Search size={16} aria-hidden="true" />
      <input
        type="search"
        value={value}
        onChange={handleChange}
        placeholder="Пошук моделі..."
        aria-label="Пошук інструментів"
        autoComplete="off"
      />
    </label>
  );
}

export function Header() {
  const { totalQty } = useCartDetails();
  const favoritesCount = useFavoritesStore((state) => state.ids.length);
  const isCartOpen = useUiStore((state) => state.isCartOpen);
  const isMenuOpen = useUiStore((state) => state.isMenuOpen);
  const openCart = useUiStore((state) => state.openCart);
  const openMenu = useUiStore((state) => state.openMenu);

  return (
    <header className="app-header">
      <div className="header-inner">
        <Link to="/" className="brand-mark">
          <span className="brand-wordmark">
            N<span className="accent-bang">!</span>KO
          </span>
          <span className="brand-sub">STORE</span>
        </Link>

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
            to="/about"
            className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
          >
            Ательє
          </NavLink>
        </nav>

        <div className="header-actions">
          <HeaderSearch />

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
