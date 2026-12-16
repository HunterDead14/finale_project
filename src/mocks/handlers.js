import { delay } from 'msw';
import { http, HttpResponse } from 'msw/http';
import { brands, categories, categoryCounts, products } from '../data/products';

const LIST_DELAY_MS = 380;
const ITEM_DELAY_MS = 300;
const ORDER_DELAY_MS = 800;

const MOCK_FAILURE_KEY = 'niko:api-fail';

function cloneProduct(product) {
  return {
    ...product,
    specs: product.specs.map((spec) => ({ ...spec })),
    finishes: [...product.finishes],
  };
}

function isFailureSimulated() {
  try {
    return window.localStorage.getItem(MOCK_FAILURE_KEY) === '1';
  } catch {
    return false;
  }
}

function serverUnavailable() {
  return HttpResponse.json(
    { message: 'Сервер тимчасово недоступний. Спробуйте ще раз.' },
    { status: 503 },
  );
}

export const handlers = [
  // GET /api/products
  http.get('/api/products', async () => {
    await delay(LIST_DELAY_MS);
    if (isFailureSimulated()) return serverUnavailable();

    return HttpResponse.json({
      items: products.map(cloneProduct),
      total: products.length,
      categories: categories.map((item) => ({ ...item })),
      brands: [...brands],
      categoryCounts: { ...categoryCounts },
    });
  }),

  // GET /api/products/:id
  http.get('/api/products/:id', async ({ params }) => {
    await delay(ITEM_DELAY_MS);
    if (isFailureSimulated()) return serverUnavailable();

    const product = products.find((item) => String(item.id) === String(params.id));

    if (!product) {
      return HttpResponse.json({ message: 'Інструмент не знайдено.' }, { status: 404 });
    }

    return HttpResponse.json(cloneProduct(product));
  }),

  // POST /api/orders
  http.post('/api/orders', async ({ request }) => {
    await delay(ORDER_DELAY_MS);
    if (isFailureSimulated()) return serverUnavailable();

    let payload;

    try {
      payload = await request.json();
    } catch {
      return HttpResponse.json({ message: 'Некоректний формат замовлення.' }, { status: 400 });
    }

    if (!payload?.items?.length) {
      return HttpResponse.json(
        { message: 'Кошик порожній. Додайте інструмент перед оформленням.' },
        { status: 400 },
      );
    }

    const orderNumber = `N!KO-${Date.now().toString().slice(-6)}`;

    return HttpResponse.json(
      {
        id: orderNumber,
        createdAt: new Date().toISOString(),
        status: 'new',
        ...payload,
      },
      { status: 201 },
    );
  }),
];
