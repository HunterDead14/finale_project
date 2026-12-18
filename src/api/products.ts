import type { Product, ProductsResponse } from '../types/catalog';
import { ApiError, apiRequest } from './http';

/**
 * GET /api/products — список інструментів і довідники для фільтрів.
 * Обробляється Next.js Route Handler (app/api/products/route.ts) через спільний handleApiRequest.
 */
export function getProducts({ signal }: { signal?: AbortSignal } = {}): Promise<ProductsResponse> {
  return apiRequest<ProductsResponse>('/products', { signal });
}

/**
 * GET /api/product?id=:id — один інструмент. Повертає null, якщо id не знайдено (404).
 */
export async function getProductById(
  id: string | number,
  { signal }: { signal?: AbortSignal } = {},
): Promise<Product | null> {
  try {
    return await apiRequest<Product>(`/product?id=${encodeURIComponent(String(id))}`, { signal });
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}
