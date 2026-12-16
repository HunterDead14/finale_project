import { ApiError, apiRequest } from './http';

/**
 * GET /api/products — список інструментів і довідники для фільтрів.
 * У dev/demo запити перехоплює MSW; із VITE_API_URL — реальний REST API.
 */
export function getProducts({ signal } = {}) {
  return apiRequest('/products', { signal });
}

/**
 * GET /api/products/:id — один інструмент. Повертає null, якщо id не знайдено (404).
 */
export async function getProductById(id, { signal } = {}) {
  try {
    return await apiRequest(`/products/${encodeURIComponent(id)}`, { signal });
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}
