import { Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { CartLine } from '../../hooks/useCartDetails';
import { formatPrice } from '../../utils/format';
import { QuantityStepper } from '../ui/QuantityStepper';

interface CartLineItemProps {
  line: CartLine;
  onDecrement: () => void;
  onIncrement: () => void;
  onRemove: () => void;
}

export function CartLineItem({ line, onDecrement, onIncrement, onRemove }: CartLineItemProps) {
  const { product, qty } = line;

  return (
    <li className="cart-line">
      <Link to={`/product/${product.id}`} className="cart-line-media">
        <img src={product.image} alt={product.imageAlt} loading="lazy" decoding="async" />
      </Link>

      <div className="cart-line-info">
        <span className="cart-item-brand">{product.brand}</span>
        <Link to={`/product/${product.id}`} className="cart-line-name">
          {product.name}
        </Link>
        <span className="cart-line-meta">{product.inStock ? 'В наявності' : 'Під замовлення'}</span>
      </div>

      <div className="cart-line-controls">
        <QuantityStepper
          qty={qty}
          onDecrement={onDecrement}
          onIncrement={onIncrement}
          label={`Кількість: ${product.name}`}
        />
        <button
          type="button"
          className="remove-btn"
          onClick={onRemove}
          aria-label={`Видалити ${product.name} з кошика`}
        >
          <Trash2 size={15} aria-hidden="true" />
          <span>Видалити</span>
        </button>
      </div>

      <span className="cart-line-price">{formatPrice(product.price * qty)}</span>
    </li>
  );
}
