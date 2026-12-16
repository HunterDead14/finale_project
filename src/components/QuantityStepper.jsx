import { Minus, Plus } from 'lucide-react';

export function QuantityStepper({ qty, onDecrement, onIncrement, label = 'Кількість' }) {
  return (
    <div className="qty-stepper" role="group" aria-label={label}>
      <button
        type="button"
        className="qty-btn"
        onClick={onDecrement}
        aria-label="Зменшити кількість"
      >
        <Minus size={14} aria-hidden="true" />
      </button>
      <span className="qty-val" aria-live="polite">
        {qty}
      </span>
      <button
        type="button"
        className="qty-btn"
        onClick={onIncrement}
        aria-label="Збільшити кількість"
      >
        <Plus size={14} aria-hidden="true" />
      </button>
    </div>
  );
}
