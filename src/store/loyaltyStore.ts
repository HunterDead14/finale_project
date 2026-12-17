import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const CASHBACK_RATE = 0.05;
export const MAX_BONUS_SHARE = 0.3;

/** 5% кешбеку бонусами від сплаченої суми замовлення. */
export function calculateCashback(total: number): number {
  return Math.max(0, Math.round(total * CASHBACK_RATE));
}

/** Скільки бонусів можна списати: не більше балансу й не більше 30% кошика. */
export function calculateMaxBonus(subtotal: number, balance: number): number {
  const available = Math.max(0, Math.min(balance, Math.floor(subtotal * MAX_BONUS_SHARE)));
  return Math.max(0, available);
}

interface LoyaltyState {
  balance: number;
  totalEarned: number;
  addBonus: (amount: number) => void;
  spendBonus: (amount: number) => void;
  reset: () => void;
}

export const useLoyaltyStore = create<LoyaltyState>()(
  persist(
    (set) => ({
      balance: 0,
      totalEarned: 0,
      addBonus: (amount) =>
        set((state) => {
          const value = Math.max(0, Math.round(amount));
          if (value === 0) return state;
          return { balance: state.balance + value, totalEarned: state.totalEarned + value };
        }),
      spendBonus: (amount) =>
        set((state) => {
          const value = Math.max(0, Math.round(amount));
          if (value === 0) return state;
          return { balance: Math.max(0, state.balance - value) };
        }),
      reset: () => set({ balance: 0, totalEarned: 0 }),
    }),
    { name: 'niko-loyalty' },
  ),
);
