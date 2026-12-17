import { useQuery } from '@tanstack/react-query';
import { getProductById } from '../api/products';
import { queryKeys } from '../query/queryClient';
import type { Product } from '../types/catalog';
import type { RequestStatus } from './useProducts';

export interface ProductQueryResult {
  status: RequestStatus;
  product: Product | null;
  error: string | null;
  retry: () => void;
}

/**
 * Обгортка над useQuery для одного інструмента.
 * Ключ містить id з параметра маршруту, тому швидка навігація між товарами
 * не показує застарілі дані: попередній запит скасовується через signal.
 */
export function useProduct(id: string | undefined): ProductQueryResult {
  const query = useQuery({
    queryKey: queryKeys.product(id ?? ''),
    queryFn: ({ signal }) => getProductById(id ?? '', { signal }),
    enabled: Boolean(id),
  });

  if (!id) {
    return { status: 'success', product: null, error: null, retry: () => {} };
  }

  return {
    status: query.status === 'pending' ? 'loading' : query.status,
    product: query.data ?? null,
    error: query.error
      ? query.error instanceof Error
        ? query.error.message
        : 'Не вдалося завантажити інструмент. Спробуйте ще раз.'
      : null,
    retry: () => {
      void query.refetch();
    },
  };
}
