import { lazy, useCallback, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { PageLoader } from './components/PageLoader';
import { SplitTransitionProvider } from './components/SplitTransition';
import { useMockApi } from './hooks/useMockApi';
import { HomeLayout } from './layouts/HomeLayout';
import { SiteLayout } from './layouts/SiteLayout';
import HomePage from './pages/HomePage';

const CatalogPage = lazy(() => import('./pages/CatalogPage'));
const ProductPage = lazy(() => import('./pages/ProductPage'));
const FavoritesPage = lazy(() => import('./pages/FavoritesPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

export default function App() {
  const isApiReady = useMockApi();
  const { pathname } = useLocation();
  const [hasSeenIntro, setHasSeenIntro] = useState(() => pathname !== '/');

  const handleIntroSeen = useCallback(() => {
    setHasSeenIntro(true);
  }, []);

  if (!isApiReady) {
    return (
      <div className="app">
        <main id="main-content" className="app-main" tabIndex={-1}>
          <PageLoader label="Готуємо сцену…" />
        </main>
      </div>
    );
  }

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
