export function CheckoutSteps() {
  return (
    <ol className="checkout-steps" aria-label="Кроки оформлення">
      <li>
        <span>01</span> Кошик
      </li>
      <li className="is-current" aria-current="step">
        <span>02</span> Оформлення
      </li>
      <li>
        <span>03</span> Готово
      </li>
    </ol>
  );
}
