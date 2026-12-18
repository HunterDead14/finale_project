'use client';

import { FormProvider } from 'react-hook-form';
import Link from 'next/link';
import { CheckoutContactSection } from '../components/checkout/CheckoutContactSection';
import { CheckoutDeliverySection } from '../components/checkout/CheckoutDeliverySection';
import { CheckoutOrderSummary } from '../components/checkout/CheckoutOrderSummary';
import { CheckoutSteps } from '../components/checkout/CheckoutSteps';
import { CheckoutSuccess } from '../components/checkout/CheckoutSuccess';
import { EmptyState } from '../components/ui/EmptyState';
import { ErrorState } from '../components/ui/ErrorState';
import { PageLoader } from '../components/ui/PageLoader';
import { useCartDetails } from '../hooks/useCartDetails';
import { useCheckout } from '../hooks/useCheckout';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function CheckoutPage() {
  const { lines, subtotal, isLoading, error, retry } = useCartDetails();
  const { methods, success, serverError, isSubmitting, handleFormSubmit } = useCheckout({
    lines,
    subtotal,
  });

  useDocumentTitle(success ? 'Замовлення прийнято' : 'Оформлення');

  if (success) {
    return <CheckoutSuccess order={success} />;
  }

  if (isLoading) {
    return (
      <div className="checkout-page">
        <div className="page-shell checkout-page-inner">
          <PageLoader label="Завантажуємо кошик…" />
        </div>
      </div>
    );
  }

  if (error && lines.length === 0) {
    return (
      <div className="checkout-page">
        <div className="page-shell checkout-page-inner">
          <h1 className="checkout-title">Оформлення</h1>
          <ErrorState title="Не вдалося завантажити кошик." text={error} onRetry={retry} />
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
            <Link href="/catalog" className="btn-secondary empty-action">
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
              onSubmit={handleFormSubmit}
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
