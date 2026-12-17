import { beforeEach, describe, expect, it } from 'vitest';
import { useCartStore } from './cartStore';
import { useFavoritesStore } from './favoritesStore';
import { calculateCashback, calculateMaxBonus, useLoyaltyStore } from './loyaltyStore';

describe('Zustand-стори', () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] });
    useFavoritesStore.setState({ ids: [] });
    useLoyaltyStore.setState({ balance: 0, totalEarned: 0 });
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

  it('loyaltyStore нараховує, списує бонуси й обмежує списання 30% кошика', () => {
    expect(calculateCashback(156000)).toBe(7800);
    expect(calculateMaxBonus(156000, 5000)).toBe(5000);
    expect(calculateMaxBonus(1000, 5000)).toBe(300);

    useLoyaltyStore.getState().addBonus(7800);
    expect(useLoyaltyStore.getState()).toMatchObject({ balance: 7800, totalEarned: 7800 });

    useLoyaltyStore.getState().spendBonus(5000);
    expect(useLoyaltyStore.getState().balance).toBe(2800);

    useLoyaltyStore.getState().spendBonus(99999);
    expect(useLoyaltyStore.getState().balance).toBe(0);

    useLoyaltyStore.getState().reset();
    expect(useLoyaltyStore.getState()).toMatchObject({ balance: 0, totalEarned: 0 });
  });
});
