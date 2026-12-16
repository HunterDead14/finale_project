import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { CartDrawer } from '../components/CartDrawer';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { MobileMenu } from '../components/MobileMenu';
import { PageLoader } from '../components/PageLoader';
import { PageTransition } from '../components/PageTransition';
import { Toast } from '../components/Toast';

export function SiteLayout() {
  return (
    <div className="app">
      <a className="skip-link" href="#main-content">
        Перейти до вмісту
      </a>

      <Header />

      <main id="main-content" className="app-main" tabIndex={-1}>
        <Suspense fallback={<PageLoader label="Завантажуємо сторінку…" />}>
          <PageTransition>
            <Outlet />
          </PageTransition>
        </Suspense>
      </main>

      <Footer />

      <CartDrawer />
      <MobileMenu />
      <Toast />
    </div>
  );
}
