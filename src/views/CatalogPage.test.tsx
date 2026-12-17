import { beforeEach, describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { getProducts } from '../api/products';
import type { ProductsResponse } from '../types/catalog';
import { productsResponseFixture } from '../test/fixtures';
import { resetNextNavigation } from '../test/nextNavigationMock';
import { renderWithProviders } from '../test/render';
import CatalogPage from './CatalogPage';

vi.mock('../api/products', () => ({
  getProducts: vi.fn(),
  getProductById: vi.fn(),
}));

const mockedGetProducts = vi.mocked(getProducts);

describe('CatalogPage — асинхронний список із підміненим API', () => {
  beforeEach(() => {
    mockedGetProducts.mockReset();
    resetNextNavigation('/catalog');
  });

  it('показує стан завантаження, а потім рендерить список з відповіді API', async () => {
    let resolveRequest: (value: ProductsResponse) => void = () => {};
    mockedGetProducts.mockReturnValue(
      new Promise<ProductsResponse>((resolve) => {
        resolveRequest = resolve;
      }),
    );

    renderWithProviders(<CatalogPage />);

    expect(screen.getByText('Завантажуємо колекцію…')).toBeInTheDocument();

    resolveRequest(productsResponseFixture);

    expect(await screen.findByRole('heading', { name: 'Fender Vintera' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Yamaha P-125' })).toBeInTheDocument();
    expect(screen.getByText('2 моделі')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Fender Vintera' })).toHaveAttribute(
      'href',
      '/product/1',
    );
    expect(mockedGetProducts).toHaveBeenCalledTimes(1);
  });

  it('показує помилку з кнопкою повтору і повторює запит', async () => {
    mockedGetProducts
      .mockRejectedValueOnce(new Error('Сервер тимчасово недоступний. Спробуйте ще раз.'))
      .mockResolvedValueOnce(productsResponseFixture);

    const user = userEvent.setup();
    renderWithProviders(<CatalogPage />);

    expect(await screen.findByText('Не вдалося завантажити колекцію.')).toBeInTheDocument();
    expect(screen.getByText('Сервер тимчасово недоступний. Спробуйте ще раз.')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Спробувати ще раз' }));

    expect(await screen.findByRole('heading', { name: 'Fender Vintera' })).toBeInTheDocument();
    expect(mockedGetProducts).toHaveBeenCalledTimes(2);
  });

  it('показує порожній стан, коли фільтр не знайшов товарів, і скидає його', async () => {
    mockedGetProducts.mockResolvedValue(productsResponseFixture);

    const user = userEvent.setup();
    renderWithProviders(<CatalogPage />);

    expect(await screen.findByRole('heading', { name: 'Fender Vintera' })).toBeInTheDocument();

    const search = screen.getByRole('searchbox', { name: 'Пошук інструментів' });
    await user.type(search, 'невідомий інструмент');

    expect(await screen.findByText('Тиша. Інструментів не знайдено.')).toBeInTheDocument();

    const clearButtons = screen.getAllByRole('button', { name: 'Очистити все' });
    await user.click(clearButtons[0] as HTMLElement);

    expect(await screen.findByRole('heading', { name: 'Fender Vintera' })).toBeInTheDocument();
  });
});
