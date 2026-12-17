import { useFormContext, useWatch } from 'react-hook-form';
import type { CheckoutFormInput } from '../../schemas/checkoutSchema';
import { CheckoutField } from './CheckoutField';

interface CheckoutDeliverySectionProps {
  serverError: string;
}

export function CheckoutDeliverySection({ serverError }: CheckoutDeliverySectionProps) {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<CheckoutFormInput>();
  const delivery = useWatch({ control, name: 'delivery' });
  const consentError = errors.consent?.message;

  return (
    <div className="checkout-section">
      <div className="section-head">
        <span className="eyebrow">Доставка</span>
        <h2 className="section-title">Куди доставити</h2>
      </div>

      <fieldset className="delivery-fieldset">
        <legend className="field-label">Спосіб доставки</legend>
        <div className="delivery-options">
          <label className={`delivery-card${delivery === 'nova-poshta' ? ' is-active' : ''}`}>
            <input type="radio" value="nova-poshta" {...register('delivery')} />
            <span>
              <strong>Нова пошта</strong>
              <small>Відділення або поштомат</small>
            </span>
          </label>
          <label className={`delivery-card${delivery === 'courier' ? ' is-active' : ''}`}>
            <input type="radio" value="courier" {...register('delivery')} />
            <span>
              <strong>Кур’єр</strong>
              <small>Адресна доставка по Києву</small>
            </span>
          </label>
        </div>
      </fieldset>

      <CheckoutField name="city" label="Місто" type="text" autoComplete="address-level2" />

      {delivery === 'nova-poshta' ? (
        <CheckoutField
          name="warehouse"
          label="Відділення"
          type="text"
          placeholder="№ відділення або адреса поштомату"
        />
      ) : (
        <CheckoutField
          name="address"
          label="Адреса"
          type="text"
          autoComplete="street-address"
          placeholder="Вулиця, будинок, квартира"
        />
      )}

      <CheckoutField name="comment" label="Коментар" optional as="textarea" rows={3} />

      <div className="checkbox-field">
        <input
          id="consent"
          type="checkbox"
          aria-invalid={Boolean(consentError)}
          aria-describedby={consentError ? 'consent-error' : undefined}
          {...register('consent')}
        />
        <label htmlFor="consent">
          Погоджуюся з умовами замовлення та обробкою персональних даних.
        </label>
      </div>
      {consentError && (
        <p className="field-error" id="consent-error" role="alert">
          {consentError}
        </p>
      )}

      {serverError && (
        <p className="server-error" role="alert">
          {serverError}
        </p>
      )}
    </div>
  );
}
