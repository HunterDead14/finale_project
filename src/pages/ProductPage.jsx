import { useParams } from 'react-router-dom';
import { ErrorState } from '../components/ErrorState';
import { PageLoader } from '../components/PageLoader';
import { ProductDetails } from '../components/product/ProductDetails';
import { products } from '../data/products';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProduct } from '../hooks/useProduct';
import NotFoundPage from './NotFoundPage';

function getRelatedProducts(product) {
  return products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);
}

export default function ProductPage() {
  const { id } = useParams();
  const { status, product, error, retry } = useProduct(id);

  let pageTitle = 'Інструмент не знайдено';
  if (status === 'loading') pageTitle = 'Завантаження інструмента';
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
        <ErrorState title="Не вдалося завантажити інструмент." text={error} onRetry={retry} />
      </div>
    );
  }

  if (!product) {
    return <NotFoundPage />;
  }

  return (
    <ProductDetails key={product.id} product={product} related={getRelatedProducts(product)} />
  );
}
