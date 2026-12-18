import type { Metadata } from 'next';
import { Suspense } from 'react';
import { CatalogSkeleton } from '../../../src/components/catalog/CatalogSkeleton';
import CatalogPage from '../../../src/views/CatalogPage';

export const metadata: Metadata = {
  title: 'Колекція — N!KO Store',
};

export default function Page() {
  return (
    <Suspense fallback={<CatalogSkeleton />}>
      <CatalogPage />
    </Suspense>
  );
}
