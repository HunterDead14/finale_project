import type { ReactNode } from 'react';
import { PageTransition } from '../components/ui/PageTransition';
import { useScrollToTop } from '../hooks/useScrollToTop';

export function HomeLayout({ children }: { children: ReactNode }) {
  useScrollToTop();

  return (
    <div className="app">
      <main id="main-content" className="app-main" tabIndex={-1}>
        <PageTransition>{children}</PageTransition>
      </main>
    </div>
  );
}
