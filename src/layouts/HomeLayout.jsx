import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { PageLoader } from '../components/PageLoader';
import { PageTransition } from '../components/PageTransition';
import { useScrollToTop } from '../hooks/useScrollToTop';

export function HomeLayout() {
  useScrollToTop();

  return (
    <div className="app">
      <main id="main-content" className="app-main" tabIndex={-1}>
        <Suspense fallback={<PageLoader label="Готуємо сцену…" />}>
          <PageTransition>
            <Outlet />
          </PageTransition>
        </Suspense>
      </main>
    </div>
  );
}
