import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { OrderResponse } from '../../types/order';
import { formatPrice } from '../../utils/format';

interface CheckoutSuccessProps {
  order: OrderResponse;
}

export function CheckoutSuccess({ order }: CheckoutSuccessProps) {
  return (
    <div className="checkout-page">
      <div className="page-shell checkout-page-inner">
        <div className="success-card">
          <span className="success-mark" aria-hidden="true">
            <Check size={28} />
          </span>
          <span className="eyebrow">Замовлення прийнято</span>
          <h1 className="success-title">Дякуємо.</h1>
          <p className="success-text">
            Замовлення <strong>{order.id}</strong> на суму{' '}
            <strong>{formatPrice(order.total)}</strong> прийнято. Ми зв’яжемося протягом години, щоб
            підтвердити деталі доставки.
          </p>
          <Link to="/catalog" className="btn-primary">
            До колекції
          </Link>
        </div>
      </div>
    </div>
  );
}
