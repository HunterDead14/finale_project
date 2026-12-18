'use client';

import { useMemo } from 'react';
import { useParams } from 'next/navigation';
import { ErrorState } from '../components/ui/ErrorState';
import { PageLoader } from '../components/ui/PageLoader';
import { ProductDetails } from '../components/product/ProductDetails';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProduct } from '../hooks/useProduct';
import { useProducts } from '../hooks/useProducts';
import NotFoundPage from './NotFoundPage';

export default function ProductPage() {
  const params = useParams<{ id?: string }>();
  const id = typeof params.id === 'string' ? params.id : undefined;
  const { status, product, error, retry } = useProduct(id);
  const { data: catalog } = useProducts();

  const related = useMemo(() => {
    if (!product || !catalog) return [];
    return catalog.items
      .filter((item) => item.category === product.category && item.id !== product.id)
      .slice(0, 3);
  }, [product, catalog]);

  let pageTitle = 'Інструмент не знайдено';
  if (status === 'loading') pageTitle = 'Завантаження інструмента';
  else if (status === 'error') pageTitle = 'Не вдалося завантажити інструмент';
  else if (product) pageTitle = product.name;

  useDocumentTitle(pageTitle);

  if (status === 'loading') {
    return (
      <div className="page-shell product-page">
        <PageLoader label="Завантажуємо інструмент…" />
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="page-shell product-page">
        <ErrorState
          titleAs="h1"
          title="Не вдалося завантажити інструмент."
          text={error}
          onRetry={retry}
        />
      </div>
    );
  }

  if (!product) {
    return <NotFoundPage />;
  }

  return <ProductDetails key={product.id} product={product} related={related} />;
}
