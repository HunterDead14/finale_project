import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/format';

interface CartSummaryProps {
  subtotal: number;
}

export function CartSummary({ subtotal }: CartSummaryProps) {
  return (
    <aside className="summary-card" aria-label="Підсумок замовлення">
      <h2 className="summary-title">Разом</h2>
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
        <span aria-live="polite">{formatPrice(subtotal)}</span>
      </div>
      <Link to="/checkout" className="btn-primary summary-cta">
        Оформити замовлення
      </Link>
      <p className="summary-note">Оплата при отриманні або за реквізитами.</p>
    </aside>
  );
}
