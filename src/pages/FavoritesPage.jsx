import { Link } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFavoritesStore } from '../store/favoritesStore';
import { formatModels } from '../utils/format';

export default function FavoritesPage() {
  useDocumentTitle('Обране');
  const ids = useFavoritesStore((state) => state.ids);
  const favoriteProducts = ids
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean);

  return (
    <div className="page-shell favorites-page">
      <div className="page-head">
        <div>
          <span className="eyebrow">Ваша добірка</span>
          <h1 className="page-title">Обране</h1>
        </div>
        <span className="page-count">{formatModels(favoriteProducts.length)}</span>
      </div>

      {favoriteProducts.length === 0 ? (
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
