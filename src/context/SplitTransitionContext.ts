import { createContext, useContext } from 'react';

export interface SplitTransitionContextValue {
  runSplitTransition: (action: () => void) => void;
}

export const SplitTransitionContext = createContext<SplitTransitionContextValue | null>(null);

export function useSplitTransition(): SplitTransitionContextValue {
  const context = useContext(SplitTransitionContext);

  if (!context) {
    throw new Error('useSplitTransition must be used within SplitTransitionProvider');
  }

  return context;
}
