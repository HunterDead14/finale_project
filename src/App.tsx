import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { SplitTransitionProvider } from './components/ui/SplitTransition';
import { HomeLayout } from './layouts/HomeLayout';
import { SiteLayout } from './layouts/SiteLayout';
import HomePage from './pages/HomePage';

const CatalogPage = lazy(() => import('./pages/CatalogPage'));
const ProductPage = lazy(() => import('./pages/ProductPage'));
const FavoritesPage = lazy(() => import('./pages/FavoritesPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const LoyaltyPage = lazy(() => import('./pages/LoyaltyPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

export default function App() {
  return (
    <SplitTransitionProvider>
      <Routes>
        <Route element={<HomeLayout />}>
          <Route path="/" element={<HomePage />} />
        </Route>

        <Route element={<SiteLayout />}>
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/loyalty" element={<LoyaltyPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </SplitTransitionProvider>
  );
}
