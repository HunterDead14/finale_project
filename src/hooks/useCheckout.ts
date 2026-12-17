import { useEffect, useState, type BaseSyntheticEvent } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm, type FieldErrors, type FieldPath, type UseFormReturn } from 'react-hook-form';
import { createOrder } from '../api/orders';
import { queryKeys } from '../query/queryClient';
import {
  checkoutSchema,
  type CheckoutFieldName,
  type CheckoutFormInput,
  type CheckoutFormOutput,
} from '../schemas/checkoutSchema';
import { useCartStore } from '../store/cartStore';
import type { OrderPayload, OrderResponse } from '../types/order';
import type { CartLine } from './useCartDetails';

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

export interface UseCheckoutResult {
  methods: UseFormReturn<CheckoutFormInput, unknown, CheckoutFormOutput>;
  success: OrderResponse | null;
  serverError: string;
  isSubmitting: boolean;
  handleFormSubmit: (event?: BaseSyntheticEvent) => Promise<void>;
}

interface UseCheckoutParams {
  lines: CartLine[];
  subtotal: number;
}

/**
 * Уся логіка оформлення замовлення: RHF + Zod, мутація створення замовлення,
 * інвалідація кешу товарів, обробка серверної помилки та success-стану.
 */
export function useCheckout({ lines, subtotal }: UseCheckoutParams): UseCheckoutResult {
  const clearCart = useCartStore((state) => state.clear);
  const queryClient = useQueryClient();
  const [success, setSuccess] = useState<OrderResponse | null>(null);
  const [serverError, setServerError] = useState('');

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

  const orderMutation = useMutation({
    mutationFn: (payload: OrderPayload) => createOrder(payload),
    onMutate: () => {
      setServerError('');
    },
    onSuccess: (order) => {
      clearCart();
      setSuccess(order);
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
      await orderMutation.mutateAsync(buildOrderPayload(values, lines, subtotal));
    } catch {
      // Помилку вже показано через onError мутації.
    }
  };

  const onInvalid = (formErrors: FieldErrors<CheckoutFormInput>) => {
    const firstError = Object.keys(formErrors)[0] as CheckoutFieldName | undefined;
    if (firstError) setFocus(firstError as FieldPath<CheckoutFormInput>);
  };

  return {
    methods,
    success,
    serverError,
    isSubmitting,
    handleFormSubmit: handleSubmit(onSubmit, onInvalid),
  };
}
