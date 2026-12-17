import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Route, Routes } from 'react-router-dom';
import { screen } from '@testing-library/react';
import { getProductById, getProducts } from '../api/products';
import { productFixtures, productsResponseFixture } from '../test/fixtures';
import { renderWithProviders } from '../test/render';
import ProductPage from './ProductPage';

vi.mock('../api/products', () => ({
  getProducts: vi.fn(),
  getProductById: vi.fn(),
}));

const mockedGetProductById = vi.mocked(getProductById);
const mockedGetProducts = vi.mocked(getProducts);

function renderProductRoute(route: string) {
  return renderWithProviders(
    <Routes>
      <Route path="/product/:id" element={<ProductPage />} />
    </Routes>,
    { route },
  );
}

describe('ProductPage — сторінка деталей за параметром маршруту', () => {
  beforeEach(() => {
    mockedGetProductById.mockReset();
    mockedGetProducts.mockReset();
    mockedGetProducts.mockResolvedValue(productsResponseFixture);
  });

  it('завантажує товар за id із URL і передає signal скасування в API', async () => {
    mockedGetProductById.mockResolvedValue(productFixtures[0] ?? null);

    renderProductRoute('/product/1');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Fender Vintera' }),
    ).toBeInTheDocument();
    expect(screen.getByText('78 000 ₴')).toBeInTheDocument();
    expect(mockedGetProductById).toHaveBeenCalledWith(
      '1',
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
  });

  it('показує 404, якщо API повернув null для невідомого id', async () => {
    mockedGetProductById.mockResolvedValue(null);

    renderProductRoute('/product/999');

    expect(await screen.findByText('Ця сторінка зійшла зі сцени.')).toBeInTheDocument();
  });
});
