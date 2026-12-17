import { Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../components/ui/EmptyState';
import { ErrorState } from '../components/ui/ErrorState';
import { PageLoader } from '../components/ui/PageLoader';
import { QuantityStepper } from '../components/ui/QuantityStepper';
import { useCartDetails } from '../hooks/useCartDetails';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useCartStore } from '../store/cartStore';
import { formatPrice } from '../utils/format';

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
          {lines.map(({ product, qty }) => (
            <li className="cart-line" key={product.id}>
              <Link to={`/product/${product.id}`} className="cart-line-media">
                <img src={product.image} alt={product.imageAlt} loading="lazy" decoding="async" />
              </Link>

              <div className="cart-line-info">
                <span className="cart-item-brand">{product.brand}</span>
                <Link to={`/product/${product.id}`} className="cart-line-name">
                  {product.name}
                </Link>
                <span className="cart-line-meta">
                  {product.inStock ? 'В наявності' : 'Під замовлення'}
                </span>
              </div>

              <div className="cart-line-controls">
                <QuantityStepper
                  qty={qty}
                  onDecrement={() => setQty(product.id, qty - 1)}
                  onIncrement={() => setQty(product.id, qty + 1)}
                  label={`Кількість: ${product.name}`}
                />
                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => removeItem(product.id)}
                  aria-label={`Видалити ${product.name} з кошика`}
                >
                  <Trash2 size={15} aria-hidden="true" />
                  <span>Видалити</span>
                </button>
              </div>

              <span className="cart-line-price">{formatPrice(product.price * qty)}</span>
            </li>
          ))}
        </ul>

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
      </div>
    </div>
  );
}
