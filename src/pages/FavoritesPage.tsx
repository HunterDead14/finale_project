import { Link } from 'react-router-dom';
import { EmptyState } from '../components/ui/EmptyState';
import { ErrorState } from '../components/ui/ErrorState';
import { PageLoader } from '../components/ui/PageLoader';
import { ProductCard } from '../components/catalog/ProductCard';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProducts } from '../hooks/useProducts';
import { selectFavoriteIds, useFavoritesStore } from '../store/favoritesStore';
import { formatModels } from '../utils/format';

export default function FavoritesPage() {
  useDocumentTitle('Обране');
  const ids = useFavoritesStore(selectFavoriteIds);
  const { status, data, error, retry } = useProducts();

  const favoriteProducts = (data?.items ?? []).filter((product) => ids.includes(product.id));

  return (
    <div className="page-shell favorites-page">
      <div className="page-head">
        <div>
          <span className="eyebrow">Ваша добірка</span>
          <h1 className="page-title">Обране</h1>
        </div>
        <span className="page-count">{formatModels(favoriteProducts.length)}</span>
      </div>

      {status === 'loading' ? (
        <PageLoader label="Завантажуємо обране…" />
      ) : status === 'error' ? (
        <ErrorState title="Не вдалося завантажити обране." text={error} onRetry={retry} />
      ) : favoriteProducts.length === 0 ? (
        <EmptyState
          title="Поки що порожньо."
          text="Зберігайте інструменти, до яких хочеться повернутися."
        >
          <Link to="/catalog" className="btn-secondary empty-action">
            До колекції
          </Link>
        </EmptyState>
      ) : (
        <div className="product-grid">
          {favoriteProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
