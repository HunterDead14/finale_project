import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check } from 'lucide-react';
import { useForm, useWatch } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { z } from 'zod';
import { createOrder } from '../api/orders';
import { EmptyState } from '../components/EmptyState';
import { useCartDetails } from '../hooks/useCartDetails';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useCartStore } from '../store/cartStore';
import { formatPrice } from '../utils/format';

const checkoutSchema = z
  .object({
    name: z.string().trim().min(2, "Вкажіть ім'я"),
    email: z.string().trim().email('Некоректний email'),
    phone: z
      .string()
      .trim()
      .transform((value) => value.replace(/[\s()-]/g, ''))
      .refine((value) => /^\+380\d{9}$/.test(value), {
        message: 'Введіть номер у форматі +380XXXXXXXXX',
      }),
    city: z.string().trim().min(2, 'Оберіть місто'),
    delivery: z.enum(['nova-poshta', 'courier']),
    warehouse: z.string().trim().optional(),
    address: z.string().trim().optional(),
    comment: z.string().trim().max(500, 'Максимум 500 символів').optional(),
    consent: z.boolean().refine((value) => value === true, {
      message: 'Потрібна згода з умовами',
    }),
  })
  .superRefine((values, context) => {
    if (values.delivery === 'nova-poshta' && !values.warehouse?.trim()) {
      context.addIssue({
        code: 'custom',
        path: ['warehouse'],
        message: 'Вкажіть номер відділення',
      });
    }

    if (values.delivery === 'courier' && !values.address?.trim()) {
      context.addIssue({
        code: 'custom',
        path: ['address'],
        message: 'Вкажіть адресу доставки',
      });
    }
  });

function FieldError({ id, message }) {
  if (!message) return null;

  return (
    <p className="field-error" id={id} role="alert">
      {message}
    </p>
  );
}

export default function CheckoutPage() {
  const { lines, subtotal } = useCartDetails();
  const clearCart = useCartStore((state) => state.clear);
  const [success, setSuccess] = useState(null);
  const [serverError, setServerError] = useState('');

  useDocumentTitle(success ? 'Замовлення прийнято' : 'Оформлення');

  const {
    register,
    handleSubmit,
    control,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '+380',
      city: '',
      delivery: 'nova-poshta',
      warehouse: '',
      address: '',
      comment: '',
      consent: false,
    },
    mode: 'onTouched',
  });

  const delivery = useWatch({ control, name: 'delivery' });

  useEffect(() => {
    if (success) window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [success]);

  const onSubmit = async (values) => {
    setServerError('');

    try {
      const order = await createOrder({
        customer: {
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone,
        },
        delivery: {
          method: values.delivery,
          city: values.city.trim(),
          warehouse: values.warehouse?.trim() || null,
          address: values.address?.trim() || null,
        },
        comment: values.comment?.trim() || '',
        items: lines.map(({ product, qty }) => ({
          productId: product.id,
          title: product.name,
          price: product.price,
          qty,
        })),
        total: subtotal,
      });

      clearCart();
      setSuccess(order);
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : 'Не вдалося оформити замовлення. Спробуйте ще раз.',
      );
    }
  };

  const onInvalid = (formErrors) => {
    const firstError = Object.keys(formErrors)[0];
    if (firstError) setFocus(firstError);
  };

  if (success) {
    return (
      <div className="checkout-page">
        <div className="page-shell checkout-page-inner">
          <div className="success-card">
            <span className="success-mark" aria-hidden="true">
              <Check size={28} />
            </span>
            <span className="eyebrow">Замовлення прийнято</span>
            <h1 className="success-title">Дякуємо.</h1>
            <p className="success-text">
              Замовлення <strong>{success.id}</strong> на суму{' '}
              <strong>{formatPrice(success.total)}</strong> прийнято. Ми зв’яжемося протягом години,
              щоб підтвердити деталі доставки.
            </p>
            <Link to="/catalog" className="btn-primary">
              До колекції
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="checkout-page">
        <div className="page-shell checkout-page-inner">
          <h1 className="checkout-title">Оформлення</h1>
          <EmptyState title="Кошик порожній." text="Додайте інструмент, щоб перейти до оформлення.">
            <Link to="/catalog" className="btn-secondary empty-action">
              До колекції
            </Link>
          </EmptyState>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="page-shell checkout-page-inner">
        <h1 className="checkout-title">Оформлення</h1>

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

        <div className="checkout-layout">
          <form
            className="checkout-form"
            onSubmit={handleSubmit(onSubmit, onInvalid)}
            noValidate
            aria-busy={isSubmitting}
          >
            <div className="checkout-section">
              <div className="section-head">
                <span className="eyebrow">Контакти</span>
                <h2 className="section-title">Кому доставити</h2>
              </div>

              <div className="field">
                <label className="field-label" htmlFor="name">
                  Ім’я та прізвище
                </label>
                <input
                  id="name"
                  className={`field-input${errors.name ? ' has-error' : ''}`}
                  type="text"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  {...register('name')}
                />
                <FieldError id="name-error" message={errors.name?.message} />
              </div>

              <div className="field-row">
                <div className="field">
                  <label className="field-label" htmlFor="email">
                    Email
                  </label>
                  <input
                    id="email"
                    className={`field-input${errors.email ? ' has-error' : ''}`}
                    type="email"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    {...register('email')}
                  />
                  <FieldError id="email-error" message={errors.email?.message} />
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="phone">
                    Телефон
                  </label>
                  <input
                    id="phone"
                    className={`field-input${errors.phone ? ' has-error' : ''}`}
                    type="tel"
                    autoComplete="tel"
                    placeholder="+380 67 000 00 00"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                    {...register('phone')}
                  />
                  <FieldError id="phone-error" message={errors.phone?.message} />
                </div>
              </div>
            </div>

            <div className="checkout-section">
              <div className="section-head">
                <span className="eyebrow">Доставка</span>
                <h2 className="section-title">Куди доставити</h2>
              </div>

              <fieldset className="delivery-fieldset">
                <legend className="field-label">Спосіб доставки</legend>
                <div className="delivery-options">
                  <label
                    className={`delivery-card${delivery === 'nova-poshta' ? ' is-active' : ''}`}
                  >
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

              <div className="field">
                <label className="field-label" htmlFor="city">
                  Місто
                </label>
                <input
                  id="city"
                  className={`field-input${errors.city ? ' has-error' : ''}`}
                  type="text"
                  autoComplete="address-level2"
                  aria-invalid={Boolean(errors.city)}
                  aria-describedby={errors.city ? 'city-error' : undefined}
                  {...register('city')}
                />
                <FieldError id="city-error" message={errors.city?.message} />
              </div>

              {delivery === 'nova-poshta' ? (
                <div className="field">
                  <label className="field-label" htmlFor="warehouse">
                    Відділення
                  </label>
                  <input
                    id="warehouse"
                    className={`field-input${errors.warehouse ? ' has-error' : ''}`}
                    type="text"
                    placeholder="№ відділення або адреса поштомату"
                    aria-invalid={Boolean(errors.warehouse)}
                    aria-describedby={errors.warehouse ? 'warehouse-error' : undefined}
                    {...register('warehouse')}
                  />
                  <FieldError id="warehouse-error" message={errors.warehouse?.message} />
                </div>
              ) : (
                <div className="field">
                  <label className="field-label" htmlFor="address">
                    Адреса
                  </label>
                  <input
                    id="address"
                    className={`field-input${errors.address ? ' has-error' : ''}`}
                    type="text"
                    autoComplete="street-address"
                    placeholder="Вулиця, будинок, квартира"
                    aria-invalid={Boolean(errors.address)}
                    aria-describedby={errors.address ? 'address-error' : undefined}
                    {...register('address')}
                  />
                  <FieldError id="address-error" message={errors.address?.message} />
                </div>
              )}

              <div className="field">
                <label className="field-label" htmlFor="comment">
                  Коментар <span className="field-optional">необов’язково</span>
                </label>
                <textarea
                  id="comment"
                  className="field-input field-textarea"
                  rows="3"
                  aria-invalid={Boolean(errors.comment)}
                  aria-describedby={errors.comment ? 'comment-error' : undefined}
                  {...register('comment')}
                />
                <FieldError id="comment-error" message={errors.comment?.message} />
              </div>

              <div className="checkbox-field">
                <input
                  id="consent"
                  type="checkbox"
                  aria-invalid={Boolean(errors.consent)}
                  aria-describedby={errors.consent ? 'consent-error' : undefined}
                  {...register('consent')}
                />
                <label htmlFor="consent">
                  Погоджуюся з умовами замовлення та обробкою персональних даних.
                </label>
              </div>
              <FieldError id="consent-error" message={errors.consent?.message} />

              {serverError && (
                <p className="server-error" role="alert">
                  {serverError}
                </p>
              )}
            </div>

            <button type="submit" className="btn-dark checkout-submit" disabled={isSubmitting}>
              {isSubmitting ? 'Обробляємо…' : 'Підтвердити замовлення'}
            </button>
          </form>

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
              <span>{formatPrice(subtotal)}</span>
            </div>
            <p className="summary-note">Оплата при отриманні або за реквізитами.</p>
          </aside>
        </div>
      </div>
    </div>
  );
}
