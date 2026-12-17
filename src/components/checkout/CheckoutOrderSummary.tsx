import type { CartLine } from '../../hooks/useCartDetails';
import { formatPrice } from '../../utils/format';

interface CheckoutOrderSummaryProps {
  lines: CartLine[];
  subtotal: number;
  bonusBalance: number;
  maxBonus: number;
  useBonus: boolean;
  onToggleBonus: (value: boolean) => void;
  appliedBonus: number;
  payableTotal: number;
  cashbackPreview: number;
}

export function CheckoutOrderSummary({
  lines,
  subtotal,
  bonusBalance,
  maxBonus,
  useBonus,
  onToggleBonus,
  appliedBonus,
  payableTotal,
  cashbackPreview,
}: CheckoutOrderSummaryProps) {
  const canUseBonus = bonusBalance > 0 && maxBonus > 0;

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

      <div className="bonus-box">
        {canUseBonus ? (
          <>
            <label className="bonus-toggle">
              <input
                type="checkbox"
                checked={useBonus}
                onChange={(event) => onToggleBonus(event.target.checked)}
                aria-describedby="bonus-hint"
              />
              <span>Використати бонуси N!KO</span>
            </label>
            <p id="bonus-hint" className="bonus-hint">
              Доступно {formatPrice(bonusBalance)} · можна списати до {formatPrice(maxBonus)} (30%
              кошика)
            </p>
          </>
        ) : (
          <p id="bonus-hint" className="bonus-hint">
            Кешбек 5% бонусами нарахується після замовлення. Баланс: {formatPrice(bonusBalance)}.
          </p>
        )}
      </div>

      <div className="summary-row">
        <span>Товари</span>
        <span>{formatPrice(subtotal)}</span>
      </div>
      <div className="summary-row">
        <span>Доставка</span>
        <span>За тарифами перевізника</span>
      </div>
      {appliedBonus > 0 && (
        <div className="summary-row summary-discount">
          <span>Бонуси N!KO</span>
          <span>−{formatPrice(appliedBonus)}</span>
        </div>
      )}
      <div className="summary-row summary-total">
        <span>До сплати</span>
        <span aria-live="polite">{formatPrice(payableTotal)}</span>
      </div>
      <p className="summary-note">
        Оплата при отриманні або за реквізитами. Нарахуємо {formatPrice(cashbackPreview)} бонусами.
      </p>
    </aside>
  );
}
