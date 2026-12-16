import { lazy, useCallback, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { SplitTransitionProvider } from './components/SplitTransition';
import { useScrollToTop } from './hooks/useScrollToTop';
import { HomeLayout } from './layouts/HomeLayout';
import { SiteLayout } from './layouts/SiteLayout';
import HomePage from './pages/HomePage';
import { useUiStore } from './store/uiStore';

const CatalogPage = lazy(() => import('./pages/CatalogPage'));
const ProductPage = lazy(() => import('./pages/ProductPage'));
const FavoritesPage = lazy(() => import('./pages/FavoritesPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

export default function App() {
  useScrollToTop();
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [hasSeenIntro, setHasSeenIntro] = useState(() => pathname !== '/');
  const closeCart = useUiStore((state) => state.closeCart);
  const closeMenu = useUiStore((state) => state.closeMenu);

  const handleIntroSeen = useCallback(() => {
    setHasSeenIntro(true);
  }, []);

  useEffect(() => {
    if (isHome) {
      closeCart();
      closeMenu();
    }
  }, [closeCart, closeMenu, isHome]);

  return (
    <SplitTransitionProvider>
      <Routes>
        <Route element={<HomeLayout />}>
          <Route
            path="/"
            element={<HomePage shouldPlayIntro={!hasSeenIntro} onIntroSeen={handleIntroSeen} />}
          />
        </Route>

        <Route element={<SiteLayout />}>
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </SplitTransitionProvider>
  );
}
