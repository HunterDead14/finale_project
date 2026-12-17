import { useEffect } from 'react';
import { CartDrawer } from '../components/layout/CartDrawer';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { MobileMenu } from '../components/layout/MobileMenu';
import { Toast } from '../components/ui/Toast';
import { useScrollToTop } from '../hooks/useScrollToTop';
import { useUiStore } from '../store/uiStore';
import { PageOutlet } from './PageOutlet';

export function SiteLayout() {
  useScrollToTop();

  const closePanels = useUiStore((state) => state.closePanels);

  useEffect(() => closePanels, [closePanels]);

  return (
    <div className="app">
      <a className="skip-link" href="#main-content">
        Перейти до вмісту
      </a>

      <Header />

      <main id="main-content" className="app-main" tabIndex={-1}>
        <PageOutlet fallbackLabel="Завантажуємо сторінку…" />
      </main>

      <Footer />

      <CartDrawer />
      <MobileMenu />
      <Toast />
    </div>
  );
}
