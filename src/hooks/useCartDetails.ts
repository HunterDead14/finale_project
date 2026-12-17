import { useMemo } from 'react';
import { selectCartItems, useCartStore, type CartItem } from '../store/cartStore';
import type { Product } from '../types/catalog';
import { useProducts, type RequestStatus } from './useProducts';

export interface CartLine extends CartItem {
  product: Product;
}

export interface CartDetails {
  lines: CartLine[];
  totalQty: number;
  subtotal: number;
  isLoading: boolean;
  status: RequestStatus;
  error: string | null;
  retry: () => void;
}

/**
 * Поєднує клієнтський кошик (Zustand: id + qty) із серверними даними товарів
 * із кешу TanStack Query. Похідні позиції та суми обчислюються в useMemo.
 */
export function useCartDetails(): CartDetails {
  const items = useCartStore(selectCartItems);
  const { status, data, error, retry } = useProducts();

  const details = useMemo(() => {
    const catalog = data?.items ?? [];
    const lines: CartLine[] = [];

    for (const item of items) {
      const product = catalog.find((entry) => entry.id === item.id);
      if (product) lines.push({ ...item, product });
    }

    const totalQty = lines.reduce((sum, line) => sum + line.qty, 0);
    const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.qty, 0);

    return { lines, totalQty, subtotal };
  }, [items, data]);

  return {
    ...details,
    isLoading: items.length > 0 && status === 'loading',
    status,
    error,
    retry,
  };
}
