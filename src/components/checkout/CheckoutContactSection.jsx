import { CheckoutField } from './CheckoutField';

export function CheckoutContactSection() {
  return (
    <div className="checkout-section">
      <div className="section-head">
        <span className="eyebrow">Контакти</span>
        <h2 className="section-title">Кому доставити</h2>
      </div>

      <CheckoutField name="name" label="Ім’я та прізвище" type="text" autoComplete="name" />

      <div className="field-row">
        <CheckoutField name="email" label="Email" type="email" autoComplete="email" />
        <CheckoutField
          name="phone"
          label="Телефон"
          type="tel"
          autoComplete="tel"
          placeholder="+380 67 000 00 00"
        />
      </div>
    </div>
  );
}
