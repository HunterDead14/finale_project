import { brands, categories, categoryCounts, products } from '../src/data/products.ts';
import type { Product, ProductsResponse } from '../src/types/catalog.ts';

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
};

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
}

function cloneProduct(product: Product): Product {
  return {
    ...product,
    specs: product.specs.map((spec) => ({ ...spec })),
    finishes: [...product.finishes],
  };
}

function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

/**
 * Публічний REST API каталогу N!KO Store.
 * Один обробник для Vercel Function (api/products.ts, api/product.ts)
 * і для Vite dev/preview middleware (server/viteApi.ts).
 *
 * GET /api/products      — список інструментів і довідники для фільтрів
 * GET /api/product?id=1  — один інструмент за id
 */
export function handleApiRequest(request: Request): Response {
  const url = new URL(request.url);
  const path = normalizePath(url.pathname);

  if (request.method === 'GET' && path === '/api/products') {
    const payload: ProductsResponse = {
      items: products.map(cloneProduct),
      total: products.length,
      categories: categories.map((item) => ({ ...item })),
      brands: [...brands],
      categoryCounts: { ...categoryCounts },
    };

    return json(payload);
  }

  if (request.method === 'GET' && path === '/api/product') {
    const id = url.searchParams.get('id');
    const product = products.find((item) => String(item.id) === id);

    if (!product) {
      return json({ message: 'Інструмент не знайдено.' }, 404);
    }

    return json(cloneProduct(product));
  }

  if (path === '/api/products' || path === '/api/product') {
    return json({ message: 'Метод не підтримується.' }, 405);
  }

  return json({ message: 'Ресурс не знайдено.' }, 404);
}
