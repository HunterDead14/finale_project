import { Minus, Plus } from 'lucide-react';

interface QuantityStepperProps {
  qty: number;
  onDecrement: () => void;
  onIncrement: () => void;
  label?: string;
}

export function QuantityStepper({
  qty,
  onDecrement,
  onIncrement,
  label = 'Кількість',
}: QuantityStepperProps) {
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
