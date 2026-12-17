'use client';

import { SiteLayout } from '../src/layouts/SiteLayout';
import NotFoundPage from '../src/views/NotFoundPage';

export default function NotFound() {
  return (
    <SiteLayout>
      <NotFoundPage />
    </SiteLayout>
  );
}
