import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { PageLoader } from '../components/ui/PageLoader';
import { PageTransition } from '../components/ui/PageTransition';

interface PageOutletProps {
  fallbackLabel: string;
}

/**
 * Спільний вихід layout-маршруту: lazy-сторінка + Suspense + PageTransition.
 * Винесено на рівень layouts, щоб HomeLayout і SiteLayout не дублювали розмітку.
 */
export function PageOutlet({ fallbackLabel }: PageOutletProps) {
  return (
    <Suspense fallback={<PageLoader label={fallbackLabel} />}>
      <PageTransition>
        <Outlet />
      </PageTransition>
    </Suspense>
  );
}
