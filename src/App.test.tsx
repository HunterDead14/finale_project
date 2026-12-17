import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { getProductById, getProducts } from './api/products';
import { useCartStore } from './store/cartStore';
import { useFavoritesStore } from './store/favoritesStore';
import { useLoyaltyStore } from './store/loyaltyStore';
import { useUiStore } from './store/uiStore';
import { productFixtures, productsResponseFixture } from './test/fixtures';
import { createTestQueryClient } from './test/render';

vi.mock('./api/products', () => ({
  getProducts: vi.fn(),
  getProductById: vi.fn(),
}));

const mockedGetProducts = vi.mocked(getProducts);
const mockedGetProductById = vi.mocked(getProductById);

function renderApp(route: string) {
  const queryClient = createTestQueryClient();

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[route]}>
        <App />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('App — роутер, layout-маршрути та підмінений API на рівні App', () => {
  beforeEach(() => {
    mockedGetProducts.mockReset();
    mockedGetProductById.mockReset();
    useCartStore.setState({ items: [] });
    useFavoritesStore.setState({ ids: [] });
    useLoyaltyStore.setState({ balance: 0, totalEarned: 0 });
    useUiStore.setState({ isCartOpen: false, isMenuOpen: false, toast: '' });
  });

  it('відкриває каталог у SiteLayout і переходить на /product/:id із завантаженням деталей', async () => {
    mockedGetProducts.mockResolvedValue(productsResponseFixture);
    mockedGetProductById.mockResolvedValue(productFixtures[0] ?? null);

    const user = userEvent.setup();
    renderApp('/catalog');

    expect(await screen.findByRole('heading', { name: 'Fender Vintera' })).toBeInTheDocument();
    expect(screen.getByRole('banner')).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Fender Vintera' }));

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Fender Vintera' }),
    ).toBeInTheDocument();
    expect(mockedGetProductById).toHaveBeenCalledWith(
      '1',
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
  });

  it('відкриває сторінку N!KO Club за маршрутом /loyalty', async () => {
    useLoyaltyStore.setState({ balance: 1250, totalEarned: 1250 });

    renderApp('/loyalty');

    expect(await screen.findByRole('heading', { name: 'N!KO Club' })).toBeInTheDocument();
    expect(screen.getByText('Доступні бонуси')).toBeInTheDocument();
  });

  it('показує 404 для невідомого маршруту', async () => {
    renderApp('/no-such-page');

    expect(await screen.findByText('Ця сторінка зійшла зі сцени.')).toBeInTheDocument();
  });
});
