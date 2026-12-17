import { Link, useNavigate } from 'react-router-dom';
import { Drawer } from '../ui/Drawer';
import { ErrorState } from '../ui/ErrorState';
import { QuantityStepper } from '../ui/QuantityStepper';
import { useCartDetails } from '../../hooks/useCartDetails';
import { useCartStore } from '../../store/cartStore';
import { useUiStore } from '../../store/uiStore';
import { formatPrice } from '../../utils/format';

export function CartDrawer() {
  const isOpen = useUiStore((state) => state.isCartOpen);
  const closeCart = useUiStore((state) => state.closeCart);
  const setQty = useCartStore((state) => state.setQty);
  const { lines, subtotal, isLoading, error, retry } = useCartDetails();
  const navigate = useNavigate();

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  const isEmpty = lines.length === 0 && !isLoading && !error;

  return (
    <Drawer
      open={isOpen}
      onClose={closeCart}
      labelledBy="cart-drawer-title"
      className="cart-drawer"
    >
      <Drawer.Header>
        <Drawer.Title id="cart-drawer-title">Кошик</Drawer.Title>
        <Drawer.Close />
      </Drawer.Header>

      <Drawer.Body>
        {isLoading && <p className="cart-empty-msg">Завантажуємо кошик…</p>}

        {!isLoading && error && (
          <ErrorState
            title="Не вдалося завантажити кошик."
            text={error}
            onRetry={retry}
            retryLabel="Повторити"
          />
        )}

        {isEmpty && (
          <div className="cart-empty">
            <p className="cart-empty-msg">Тиша. Час обрати свій звук.</p>
            <Link to="/catalog" className="btn-secondary cart-empty-link" onClick={closeCart}>
              До колекції
            </Link>
          </div>
        )}

        {lines.length > 0 && (
          <ul className="cart-list">
            {lines.map(({ product, qty }) => (
              <li className="cart-item" key={product.id}>
                <div className="cart-thumb">
                  <img src={product.image} alt="" loading="lazy" decoding="async" />
                </div>
                <div className="cart-item-info">
                  <div>
                    <div className="cart-item-brand">{product.brand}</div>
                    <Link
                      to={`/product/${product.id}`}
                      className="cart-item-name"
                      onClick={closeCart}
                    >
                      {product.name}
                    </Link>
                  </div>
                  <div className="cart-item-bottom">
                    <QuantityStepper
                      qty={qty}
                      onDecrement={() => setQty(product.id, qty - 1)}
                      onIncrement={() => setQty(product.id, qty + 1)}
                      label={`Кількість: ${product.name}`}
                    />
                    <span className="cart-item-price">{formatPrice(product.price * qty)}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Drawer.Body>

      {lines.length > 0 && (
        <Drawer.Footer>
          <div className="subtotal-row">
            <span className="subtotal-label">Разом</span>
            <span className="subtotal-val" aria-live="polite">
              {formatPrice(subtotal)}
            </span>
          </div>
          <button type="button" className="btn-primary-full" onClick={handleCheckout}>
            Оформити замовлення
          </button>
          <button type="button" className="continue-link" onClick={closeCart}>
            Продовжити покупки
          </button>
        </Drawer.Footer>
      )}
    </Drawer>
  );
}
