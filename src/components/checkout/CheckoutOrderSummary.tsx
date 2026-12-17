import type { CartLine } from '../../hooks/useCartDetails';
import { formatPrice } from '../../utils/format';

interface CheckoutOrderSummaryProps {
  lines: CartLine[];
  subtotal: number;
}

export function CheckoutOrderSummary({ lines, subtotal }: CheckoutOrderSummaryProps) {
  return (
    <aside className="checkout-summary" aria-label="Ваше замовлення">
      <h2 className="summary-title">Ваше замовлення</h2>
      <ul className="checkout-items">
        {lines.map(({ product, qty }) => (
          <li key={product.id}>
            <span>
              {product.name} <span className="checkout-qty">× {qty}</span>
            </span>
            <span>{formatPrice(product.price * qty)}</span>
          </li>
        ))}
      </ul>
      <div className="summary-row">
        <span>Товари</span>
        <span>{formatPrice(subtotal)}</span>
      </div>
      <div className="summary-row">
        <span>Доставка</span>
        <span>За тарифами перевізника</span>
      </div>
      <div className="summary-row summary-total">
        <span>До сплати</span>
        <span>{formatPrice(subtotal)}</span>
      </div>
      <p className="summary-note">Оплата при отриманні або за реквізитами.</p>
    </aside>
  );
}
