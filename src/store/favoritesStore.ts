import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface FavoritesState {
  ids: number[];
  toggle: (id: number) => void;
  clear: () => void;
}

export const selectFavoriteIds = (state: FavoritesState): number[] => state.ids;

export const selectFavoritesCount = (state: FavoritesState): number => state.ids.length;

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set) => ({
      ids: [],
      toggle: (id) =>
        set((state) => ({
          ids: state.ids.includes(id)
            ? state.ids.filter((savedId) => savedId !== id)
            : [...state.ids, id],
        })),
      clear: () => set({ ids: [] }),
    }),
    { name: 'niko-favorites', skipHydration: true },
  ),
);
