import { memo } from 'react';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../../store/cartStore';
import { useFavoritesStore } from '../../store/favoritesStore';
import { useUiStore } from '../../store/uiStore';
import type { Product } from '../../types/catalog';
import { formatPrice } from '../../utils/format';

interface ProductCardProps {
  product: Product;
}

/**
 * React.memo: картка рендериться лише тоді, коли змінюється її product.
 * Під час пошуку/фільтрації в каталозі об'єкти товарів з кешу TanStack Query
 * зберігають ту саму референцію, тому решта карток не перерендерюються.
 */
export const ProductCard = memo(function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const showToast = useUiStore((state) => state.showToast);
  const isSaved = useFavoritesStore((state) => state.ids.includes(product.id));
  const toggleFavorite = useFavoritesStore((state) => state.toggle);

  const handleAdd = () => {
    addItem(product.id);
    showToast('Додано до кошика');
  };

  const handleFavorite = () => {
    toggleFavorite(product.id);
    showToast(isSaved ? 'Прибрано з обраного' : 'Додано в обране');
  };

  return (
    <article className="product-card">
      <div className="card-media">
        <Link
          to={`/product/${product.id}`}
          className="card-media-link"
          aria-label={`Переглянути ${product.name}`}
        >
          <img src={product.image} alt={product.imageAlt} decoding="async" />
        </Link>

        <button
          type="button"
          className={`card-fav-btn${isSaved ? ' is-saved' : ''}`}
          onClick={handleFavorite}
          aria-pressed={isSaved}
          aria-label={
            isSaved ? `Прибрати ${product.name} з обраного` : `Додати ${product.name} в обране`
          }
        >
          <Heart size={17} fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" />
        </button>

        <button type="button" className="card-quick-add" onClick={handleAdd}>
          Додати до кошика
        </button>
      </div>

      <div className="card-meta">
        <div className="card-top-row">
          <span className="card-brand">{product.brand}</span>
          <span className={`card-status${product.inStock ? '' : ' is-order'}`}>
            {product.inStock ? 'В наявності' : 'Під замовлення'}
          </span>
        </div>
        <h3 className="card-name">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <span className="card-price">{formatPrice(product.price)}</span>
      </div>
    </article>
  );
});
