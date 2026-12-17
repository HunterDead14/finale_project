'use client';

import { Suspense } from 'react';
import { CatalogSkeleton } from '../../../src/components/catalog/CatalogSkeleton';
import CatalogPage from '../../../src/views/CatalogPage';

export default function Page() {
  return (
    <Suspense fallback={<CatalogSkeleton />}>
      <CatalogPage />
    </Suspense>
  );
}
