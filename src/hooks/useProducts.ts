import { useQuery } from '@tanstack/react-query';
import { getProducts } from '../api/products';
import { queryKeys } from '../query/queryClient';
import type { ProductsResponse } from '../types/catalog';

export type RequestStatus = 'loading' | 'success' | 'error';

export interface ProductsQueryResult {
  status: RequestStatus;
  data: ProductsResponse | null;
  error: string | null;
  retry: () => void;
  isFetching: boolean;
}

/**
 * Обгортка над useQuery для списку інструментів.
 * Ключ запиту — ['products']; сторінка деталей і кошик читають той самий кеш.
 */
export function useProducts(): ProductsQueryResult {
  const query = useQuery({
    queryKey: queryKeys.products,
    queryFn: ({ signal }) => getProducts({ signal }),
  });

  return {
    status: query.status === 'pending' ? 'loading' : query.status,
    data: query.data ?? null,
    error: query.error
      ? query.error instanceof Error
        ? query.error.message
        : 'Не вдалося завантажити колекцію. Спробуйте ще раз.'
      : null,
    retry: () => {
      void query.refetch();
    },
    isFetching: query.isFetching,
  };
}
