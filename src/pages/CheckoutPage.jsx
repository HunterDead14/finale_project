import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormProvider, useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { createOrder } from '../api/orders';
import { CheckoutContactSection } from '../components/checkout/CheckoutContactSection';
import { CheckoutDeliverySection } from '../components/checkout/CheckoutDeliverySection';
import { CheckoutOrderSummary } from '../components/checkout/CheckoutOrderSummary';
import { CheckoutSteps } from '../components/checkout/CheckoutSteps';
import { CheckoutSuccess } from '../components/checkout/CheckoutSuccess';
import { EmptyState } from '../components/EmptyState';
import { useCartDetails } from '../hooks/useCartDetails';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { checkoutSchema } from '../schemas/checkoutSchema';
import { useCartStore } from '../store/cartStore';

const DEFAULT_VALUES = {
  name: '',
  email: '',
  phone: '+380',
  city: '',
  delivery: 'nova-poshta',
  warehouse: '',
  address: '',
  comment: '',
  consent: false,
};

export default function CheckoutPage() {
  const { lines, subtotal } = useCartDetails();
  const clearCart = useCartStore((state) => state.clear);
  const [success, setSuccess] = useState(null);
  const [serverError, setServerError] = useState('');

  useDocumentTitle(success ? 'Замовлення прийнято' : 'Оформлення');

  const methods = useForm({
    resolver: zodResolver(checkoutSchema),
    defaultValues: DEFAULT_VALUES,
    mode: 'onTouched',
  });
  const {
    handleSubmit,
    setFocus,
    formState: { isSubmitting },
  } = methods;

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
    return <CheckoutSuccess order={success} />;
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
        <CheckoutSteps />

        <div className="checkout-layout">
          <FormProvider {...methods}>
            <form
              className="checkout-form"
              onSubmit={handleSubmit(onSubmit, onInvalid)}
              noValidate
              aria-busy={isSubmitting}
            >
              <CheckoutContactSection />
              <CheckoutDeliverySection serverError={serverError} />

              <button type="submit" className="btn-dark checkout-submit" disabled={isSubmitting}>
                {isSubmitting ? 'Обробляємо…' : 'Підтвердити замовлення'}
              </button>
            </form>
          </FormProvider>

          <CheckoutOrderSummary lines={lines} subtotal={subtotal} />
        </div>
      </div>
    </div>
  );
}
