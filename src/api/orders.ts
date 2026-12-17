import type { OrderPayload, OrderResponse } from '../types/order';
import { apiRequest } from './http';

const DUMMYJSON_BASE = 'https://dummyjson.com';

interface DummyJsonCartResponse {
  id: number;
  total: number;
  discountedTotal: number;
  userId: number;
  totalProducts: number;
  totalQuantity: number;
}

/**
 * POST https://dummyjson.com/carts/add — публічний REST API запису (імітація).
 * DummyJSON повертає створений кошик, але не зберігає його; після успішної
 * відповіді застосунок сам очищає кошик та інвалідує кеш товарів.
 */
export async function createOrder(
  payload: OrderPayload,
  { signal }: { signal?: AbortSignal } = {},
): Promise<OrderResponse> {
  const cart = await apiRequest<DummyJsonCartResponse>('/carts/add', {
    baseUrl: DUMMYJSON_BASE,
    method: 'POST',
    signal,
    body: {
      userId: 1,
      products: payload.items.map((item) => ({
        id: item.productId,
        quantity: item.qty,
      })),
    },
  });

  return {
    ...payload,
    id: `N!KO-${String(cart.id).padStart(4, '0')}`,
    createdAt: new Date().toISOString(),
    status: 'new',
  };
}
