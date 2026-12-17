import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: number;
  qty: number;
}

export interface CartState {
  items: CartItem[];
  addItem: (id: number, qty?: number) => void;
  removeItem: (id: number) => void;
  setQty: (id: number, qty: number) => void;
  clear: () => void;
}

export const selectCartItems = (state: CartState): CartItem[] => state.items;

export const selectCartCount = (state: CartState): number =>
  state.items.reduce((sum, item) => sum + item.qty, 0);

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (id, qty = 1) =>
        set((state) => {
          const existing = state.items.find((item) => item.id === id);
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.id === id ? { ...item, qty: item.qty + qty } : item,
              ),
            };
          }
          return { items: [...state.items, { id, qty }] };
        }),
      removeItem: (id) => set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
      setQty: (id, qty) =>
        set((state) => ({
          items:
            qty <= 0
              ? state.items.filter((item) => item.id !== id)
              : state.items.map((item) => (item.id === id ? { ...item, qty } : item)),
        })),
      clear: () => set({ items: [] }),
    }),
    { name: 'niko-cart', skipHydration: true },
  ),
);
