'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { SplitTransitionProvider } from '../src/components/ui/SplitTransition';
import { createQueryClient } from '../src/query/queryClient';
import { useCartStore } from '../src/store/cartStore';
import { useFavoritesStore } from '../src/store/favoritesStore';

/**
 * Клієнтські провайдери застосунку: TanStack Query, split-перехід і
 * ручна гідратація Zustand-сторів із localStorage (без SSR-розбіжностей).
 */
export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(createQueryClient);

  useEffect(() => {
    void useCartStore.persist.rehydrate();
    void useFavoritesStore.persist.rehydrate();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <SplitTransitionProvider>{children}</SplitTransitionProvider>
    </QueryClientProvider>
  );
}
