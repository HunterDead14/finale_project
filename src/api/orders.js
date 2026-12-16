import { apiRequest } from './http';

/**
 * POST /api/orders — створення замовлення (MSW-мок або реальний REST API).
 */
export function createOrder(payload, { signal } = {}) {
  return apiRequest('/orders', { method: 'POST', body: payload, signal });
}
