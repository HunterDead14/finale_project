import { createContext, useContext } from 'react';

export const SplitTransitionContext = createContext(null);

export function useSplitTransition() {
  const context = useContext(SplitTransitionContext);

  if (!context) {
    throw new Error('useSplitTransition must be used within SplitTransitionProvider');
  }

  return context;
}
