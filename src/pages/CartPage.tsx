import { Link } from 'react-router-dom';
import { CartLineItem } from '../components/cart/CartLineItem';
import { CartSummary } from '../components/cart/CartSummary';
import { EmptyState } from '../components/ui/EmptyState';
import { ErrorState } from '../components/ui/ErrorState';
import { PageLoader } from '../components/ui/PageLoader';
import { useCartDetails } from '../hooks/useCartDetails';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useCartStore } from '../store/cartStore';

export default function CartPage() {
  useDocumentTitle('Кошик');
  const { lines, subtotal, isLoading, error, retry } = useCartDetails();
  const setQty = useCartStore((state) => state.setQty);
  const removeItem = useCartStore((state) => state.removeItem);

  if (isLoading) {
    return (
      <div className="page-shell cart-page">
        <PageLoader label="Завантажуємо кошик…" />
      </div>
    );
  }

  if (error && lines.length === 0) {
    return (
      <div className="page-shell cart-page">
        <div className="page-head">
          <h1 className="page-title">Кошик</h1>
        </div>
        <ErrorState title="Не вдалося завантажити кошик." text={error} onRetry={retry} />
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="page-shell cart-page">
        <div className="page-head">
          <h1 className="page-title">Кошик</h1>
        </div>
        <EmptyState title="Тиша. Час обрати свій звук." text="У кошику поки немає інструментів.">
          <Link to="/catalog" className="btn-secondary empty-action">
            До колекції
          </Link>
        </EmptyState>
      </div>
    );
  }

  return (
    <div className="page-shell cart-page">
      <div className="page-head">
        <div>
          <span className="eyebrow">Крок 01</span>
          <h1 className="page-title">Кошик</h1>
        </div>
        <Link to="/catalog" className="text-link">
          Продовжити покупки
        </Link>
      </div>

      <div className="cart-layout">
        <ul className="cart-lines">
          {lines.map((line) => (
            <CartLineItem
              key={line.product.id}
              line={line}
              onDecrement={() => setQty(line.product.id, line.qty - 1)}
              onIncrement={() => setQty(line.product.id, line.qty + 1)}
              onRemove={() => removeItem(line.product.id)}
            />
          ))}
        </ul>

        <CartSummary subtotal={subtotal} />
      </div>
    </div>
  );
}
