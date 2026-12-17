import { Link } from 'react-router-dom';
import type { CartLine } from '../../hooks/useCartDetails';
import { formatPrice } from '../../utils/format';
import { QuantityStepper } from '../ui/QuantityStepper';

interface CartDrawerItemProps {
  line: CartLine;
  onDecrement: () => void;
  onIncrement: () => void;
  onClose: () => void;
}

export function CartDrawerItem({ line, onDecrement, onIncrement, onClose }: CartDrawerItemProps) {
  const { product, qty } = line;

  return (
    <li className="cart-item">
      <div className="cart-thumb">
        <img src={product.image} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="cart-item-info">
        <div>
          <div className="cart-item-brand">{product.brand}</div>
          <Link to={`/product/${product.id}`} className="cart-item-name" onClick={onClose}>
            {product.name}
          </Link>
        </div>
        <div className="cart-item-bottom">
          <QuantityStepper
            qty={qty}
            onDecrement={onDecrement}
            onIncrement={onIncrement}
            label={`Кількість: ${product.name}`}
          />
          <span className="cart-item-price">{formatPrice(product.price * qty)}</span>
        </div>
      </div>
    </li>
  );
}
