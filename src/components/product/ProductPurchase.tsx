import { useState } from 'react';
import { Heart } from 'lucide-react';
import { QuantityStepper } from '../ui/QuantityStepper';
import { useCartStore } from '../../store/cartStore';
import { useFavoritesStore } from '../../store/favoritesStore';
import { useUiStore } from '../../store/uiStore';
import type { Product } from '../../types/catalog';

interface ProductPurchaseProps {
  product: Product;
}

export function ProductPurchase({ product }: ProductPurchaseProps) {
  const [qty, setQty] = useState(1);
  const addItem = useCartStore((state) => state.addItem);
  const showToast = useUiStore((state) => state.showToast);
  const isSaved = useFavoritesStore((state) => state.ids.includes(product.id));
  const toggleFavorite = useFavoritesStore((state) => state.toggle);

  const handleAdd = () => {
    addItem(product.id, qty);
    showToast('Додано до кошика');
  };

  const handleFavorite = () => {
    toggleFavorite(product.id);
    showToast(isSaved ? 'Прибрано з обраного' : 'Додано в обране');
  };

  return (
    <div className="product-buy">
      <QuantityStepper
        qty={qty}
        onDecrement={() => setQty((value) => Math.max(1, value - 1))}
        onIncrement={() => setQty((value) => value + 1)}
        label="Кількість інструментів"
      />
      <button type="button" className="btn-primary product-add" onClick={handleAdd}>
        Додати до кошика
      </button>
      <button
        type="button"
        className={`product-fav${isSaved ? ' is-saved' : ''}`}
        onClick={handleFavorite}
        aria-pressed={isSaved}
        aria-label={
          isSaved ? `Прибрати ${product.name} з обраного` : `Додати ${product.name} в обране`
        }
      >
        <Heart size={18} fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" />
      </button>
    </div>
  );
}
