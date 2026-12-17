import { create } from 'zustand';

export interface UiState {
  isCartOpen: boolean;
  isMenuOpen: boolean;
  toast: string;
  openCart: () => void;
  closeCart: () => void;
  openMenu: () => void;
  closeMenu: () => void;
  closePanels: () => void;
  showToast: (message: string) => void;
  clearToast: () => void;
}

export const selectIsCartOpen = (state: UiState): boolean => state.isCartOpen;
export const selectIsMenuOpen = (state: UiState): boolean => state.isMenuOpen;
export const selectToast = (state: UiState): string => state.toast;

export const useUiStore = create<UiState>((set) => ({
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
