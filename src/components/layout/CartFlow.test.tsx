import { beforeEach, describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { queryKeys } from '../../query/queryClient';
import { useCartStore } from '../../store/cartStore';
import { useFavoritesStore } from '../../store/favoritesStore';
import { useUiStore } from '../../store/uiStore';
import { productsResponseFixture } from '../../test/fixtures';
import { resetNextNavigation } from '../../test/nextNavigationMock';
import { createTestQueryClient, renderWithProviders } from '../../test/render';
import { CartDrawer } from './CartDrawer';
import { Header } from './Header';

describe('Спільний стан Zustand і Compound Components', () => {
  beforeEach(() => {
    resetNextNavigation('/catalog');
    useCartStore.setState({ items: [{ id: 1, qty: 2 }] });
    useFavoritesStore.setState({ ids: [] });
    useUiStore.setState({ isCartOpen: false, isMenuOpen: false, toast: '' });
  });

  it('лічильник у Header і вміст CartDrawer читають той самий кошик', async () => {
    const queryClient = createTestQueryClient();
    queryClient.setQueryData(queryKeys.products, productsResponseFixture);

    const user = userEvent.setup();
    renderWithProviders(
      <>
        <Header />
        <CartDrawer />
      </>,
      { queryClient },
    );

    const catalogLink = screen.getByRole('link', { name: 'Каталог' });
    expect(catalogLink).toHaveAttribute('href', '/catalog');
    expect(catalogLink).toHaveClass('is-active');

    const cartTrigger = screen.getByRole('button', { name: /Кошик/ });
    expect(cartTrigger).toHaveTextContent('2');
    expect(cartTrigger).toHaveAttribute('aria-expanded', 'false');

    await user.click(cartTrigger);

    expect(cartTrigger).toHaveAttribute('aria-expanded', 'true');

    const dialog = document.querySelector('dialog.cart-drawer');
    expect(dialog).not.toBeNull();
    expect(dialog).toHaveAttribute('open');
    expect(screen.getByRole('heading', { name: 'Кошик' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Fender Vintera' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Закрити' }));

    expect(cartTrigger).toHaveAttribute('aria-expanded', 'false');
    expect(dialog).not.toHaveAttribute('open');
  });
});
