import { beforeEach, describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { getProductById, getProducts } from '../api/products';
import { ApiError } from '../api/http';
import { productFixtures, productsResponseFixture } from '../test/fixtures';
import { resetNextNavigation } from '../test/nextNavigationMock';
import { renderWithProviders } from '../test/render';
import ProductPage from './ProductPage';

vi.mock('../api/products', () => ({
  getProducts: vi.fn(),
  getProductById: vi.fn(),
}));

const mockedGetProductById = vi.mocked(getProductById);
const mockedGetProducts = vi.mocked(getProducts);

describe('ProductPage — сторінка деталей за параметром маршруту', () => {
  beforeEach(() => {
    mockedGetProductById.mockReset();
    mockedGetProducts.mockReset();
    mockedGetProducts.mockResolvedValue(productsResponseFixture);
  });

  it('завантажує товар за id із параметра маршруту і передає signal скасування в API', async () => {
    mockedGetProductById.mockResolvedValue(productFixtures[0] ?? null);
    resetNextNavigation('/product/1', '', { id: '1' });

    renderWithProviders(<ProductPage />);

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
    resetNextNavigation('/product/999', '', { id: '999' });

    renderWithProviders(<ProductPage />);

    expect(await screen.findByText('Ця сторінка зійшла зі сцени.')).toBeInTheDocument();
  });

  it('показує h1 і коректний заголовок вкладки, якщо API повернув 500', async () => {
    mockedGetProductById.mockRejectedValue(
      new ApiError('Сервер тимчасово недоступний. Спробуйте ще раз.', { status: 500 }),
    );
    resetNextNavigation('/product/1', '', { id: '1' });

    renderWithProviders(<ProductPage />);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Не вдалося завантажити інструмент.' }),
    ).toBeInTheDocument();
    expect(document.title).toBe('Не вдалося завантажити інструмент — N!KO Store');
  });
});
