import { create } from 'zustand';

export const useUiStore = create((set) => ({
  isCartOpen: false,
  isMenuOpen: false,
  toast: '',
  openCart: () => set({ isCartOpen: true }),
  closeCart: () => set({ isCartOpen: false }),
  openMenu: () => set({ isMenuOpen: true }),
  closeMenu: () => set({ isMenuOpen: false }),
  closePanels: () => set({ isCartOpen: false, isMenuOpen: false }),
  showToast: (message) => set({ toast: message }),
  clearToast: () => set({ toast: '' }),
}));
