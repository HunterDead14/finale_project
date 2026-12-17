import { beforeEach, describe, expect, it } from 'vitest';
import { useCartStore } from './cartStore';
import { useFavoritesStore } from './favoritesStore';

describe('Zustand-стори', () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] });
    useFavoritesStore.setState({ ids: [] });
    window.localStorage.clear();
  });

  it('cartStore додає товар, сумує кількість і видаляє позиції з нульовою кількістю', () => {
    const cart = useCartStore.getState();

    cart.addItem(1);
    cart.addItem(1, 2);
    cart.addItem(6, 1);

    expect(useCartStore.getState().items).toEqual([
      { id: 1, qty: 3 },
      { id: 6, qty: 1 },
    ]);

    useCartStore.getState().setQty(1, 0);
    expect(useCartStore.getState().items).toEqual([{ id: 6, qty: 1 }]);

    useCartStore.getState().removeItem(6);
    expect(useCartStore.getState().items).toEqual([]);

    useCartStore.getState().addItem(2, 4);
    useCartStore.getState().clear();
    expect(useCartStore.getState().items).toEqual([]);
  });

  it('favoritesStore перемикає id та очищається', () => {
    useFavoritesStore.getState().toggle(1);
    useFavoritesStore.getState().toggle(6);
    expect(useFavoritesStore.getState().ids).toEqual([1, 6]);

    useFavoritesStore.getState().toggle(1);
    expect(useFavoritesStore.getState().ids).toEqual([6]);

    useFavoritesStore.getState().clear();
    expect(useFavoritesStore.getState().ids).toEqual([]);
  });
});
