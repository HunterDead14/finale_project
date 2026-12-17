import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { FormProvider, useForm, type FieldErrors, type FieldPath } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { createOrder } from '../api/orders';
import { CheckoutContactSection } from '../components/checkout/CheckoutContactSection';
import { CheckoutDeliverySection } from '../components/checkout/CheckoutDeliverySection';
import type { CheckoutFieldName } from '../components/checkout/CheckoutField';
import { CheckoutOrderSummary } from '../components/checkout/CheckoutOrderSummary';
import { CheckoutSteps } from '../components/checkout/CheckoutSteps';
import { CheckoutSuccess } from '../components/checkout/CheckoutSuccess';
import { EmptyState } from '../components/ui/EmptyState';
import { ErrorState } from '../components/ui/ErrorState';
import { PageLoader } from '../components/ui/PageLoader';
import { useCartDetails, type CartLine } from '../hooks/useCartDetails';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { queryKeys } from '../query/queryClient';
import {
  checkoutSchema,
  type CheckoutFormInput,
  type CheckoutFormOutput,
} from '../schemas/checkoutSchema';
import { useCartStore } from '../store/cartStore';
import { calculateCashback, calculateMaxBonus, useLoyaltyStore } from '../store/loyaltyStore';
import type { OrderPayload, OrderResponse } from '../types/order';

const DEFAULT_VALUES: CheckoutFormInput = {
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

interface CompletedOrder {
  order: OrderResponse;
  bonusUsed: number;
  bonusEarned: number;
}

interface OrderMutationVariables {
  payload: OrderPayload;
  bonusUsed: number;
}

function buildOrderPayload(
  values: CheckoutFormOutput,
  lines: CartLine[],
  total: number,
): OrderPayload {
  return {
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
    total,
  };
}

export default function CheckoutPage() {
  const { lines, subtotal, isLoading, error, retry } = useCartDetails();
  const clearCart = useCartStore((state) => state.clear);
  const bonusBalance = useLoyaltyStore((state) => state.balance);
  const addBonus = useLoyaltyStore((state) => state.addBonus);
  const spendBonus = useLoyaltyStore((state) => state.spendBonus);
  const queryClient = useQueryClient();
  const [success, setSuccess] = useState<CompletedOrder | null>(null);
  const [serverError, setServerError] = useState('');
  const [useBonus, setUseBonus] = useState(false);

  useDocumentTitle(success ? 'Замовлення прийнято' : 'Оформлення');

  const methods = useForm<CheckoutFormInput, unknown, CheckoutFormOutput>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: DEFAULT_VALUES,
    mode: 'onTouched',
  });
  const {
    handleSubmit,
    setFocus,
    formState: { isSubmitting },
  } = methods;

  const maxBonus = calculateMaxBonus(subtotal, bonusBalance);
  const appliedBonus = useBonus ? maxBonus : 0;
  const payableTotal = Math.max(0, subtotal - appliedBonus);
  const cashbackPreview = calculateCashback(payableTotal);

  const orderMutation = useMutation({
    mutationFn: ({ payload }: OrderMutationVariables) => createOrder(payload),
    onMutate: () => {
      setServerError('');
    },
    onSuccess: (order, variables) => {
      const bonusEarned = calculateCashback(order.total);

      if (variables.bonusUsed > 0) spendBonus(variables.bonusUsed);
      if (bonusEarned > 0) addBonus(bonusEarned);

      clearCart();
      setSuccess({ order, bonusUsed: variables.bonusUsed, bonusEarned });

      // Після запису інвалідуємо кеш товарів: каталог і сторінка деталей
      // отримають свіжі дані з API (наявність, ціни).
      void queryClient.invalidateQueries({ queryKey: queryKeys.products });
    },
    onError: (mutationError) => {
      setServerError(
        mutationError instanceof Error
          ? mutationError.message
          : 'Не вдалося оформити замовлення. Спробуйте ще раз.',
      );
    },
  });

  useEffect(() => {
    if (success) window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [success]);

  const onSubmit = async (values: CheckoutFormOutput) => {
    setServerError('');

    try {
      await orderMutation.mutateAsync({
        payload: buildOrderPayload(values, lines, payableTotal),
        bonusUsed: appliedBonus,
      });
    } catch {
      // Помилку вже показано через onError мутації.
    }
  };

  const onInvalid = (formErrors: FieldErrors<CheckoutFormInput>) => {
    const firstError = Object.keys(formErrors)[0] as CheckoutFieldName | undefined;
    if (firstError) setFocus(firstError as FieldPath<CheckoutFormInput>);
  };

  if (success) {
    return (
      <CheckoutSuccess
        order={success.order}
        bonusUsed={success.bonusUsed}
        bonusEarned={success.bonusEarned}
      />
    );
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

          <CheckoutOrderSummary
            lines={lines}
            subtotal={subtotal}
            bonusBalance={bonusBalance}
            maxBonus={maxBonus}
            useBonus={useBonus}
            onToggleBonus={setUseBonus}
            appliedBonus={appliedBonus}
            payableTotal={payableTotal}
            cashbackPreview={cashbackPreview}
          />
        </div>
      </div>
    </div>
  );
}
