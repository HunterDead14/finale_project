import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CartDrawerItem } from '../cart/CartDrawerItem';
import { useCartDetails } from '../../hooks/useCartDetails';
import { useCartStore } from '../../store/cartStore';
import { selectIsCartOpen, useUiStore } from '../../store/uiStore';
import { formatPrice } from '../../utils/format';
import { Drawer } from '../ui/Drawer';
import { ErrorState } from '../ui/ErrorState';

export function CartDrawer() {
  const router = useRouter();
  const isOpen = useUiStore(selectIsCartOpen);
  const closeCart = useUiStore((state) => state.closeCart);
  const setQty = useCartStore((state) => state.setQty);
  const { lines, subtotal, isLoading, error, retry } = useCartDetails();

  const handleCheckout = () => {
    closeCart();
    router.push('/checkout');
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
            <Link href="/catalog" className="btn-secondary cart-empty-link" onClick={closeCart}>
              До колекції
            </Link>
          </div>
        )}

        {lines.length > 0 && (
          <ul className="cart-list">
            {lines.map((line) => (
              <CartDrawerItem
                key={line.product.id}
                line={line}
                onDecrement={() => setQty(line.product.id, line.qty - 1)}
                onIncrement={() => setQty(line.product.id, line.qty + 1)}
                onClose={closeCart}
              />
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
