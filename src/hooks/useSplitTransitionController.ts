import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { SplitTransitionContextValue } from '../context/SplitTransitionContext';
import { prefersReducedMotion } from '../utils/motion';

const COVER_MS = 330;
const REVEAL_MS = 700;

export type SplitPhase = 'idle' | 'cover' | 'reveal';

export interface SplitTransitionController {
  phase: SplitPhase;
  value: SplitTransitionContextValue;
}

/**
 * Таймлайн split-переходу: cover → навігація → reveal → idle.
 * Прибирає таймери/RAF з компонента-провайдера й лишає йому тільки рендер.
 */
export function useSplitTransitionController(): SplitTransitionController {
  const [phase, setPhase] = useState<SplitPhase>('idle');
  const phaseRef = useRef<SplitPhase>('idle');
  const actionRef = useRef<(() => void) | null>(null);
  const timeoutsRef = useRef<number[]>([]);
  const rafsRef = useRef<number[]>([]);

  const clearScheduled = useCallback(() => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    rafsRef.current.forEach((id) => window.cancelAnimationFrame(id));
    timeoutsRef.current = [];
    rafsRef.current = [];
  }, []);

  useEffect(() => clearScheduled, [clearScheduled]);

  const runSplitTransition = useCallback((action: () => void) => {
    if (phaseRef.current !== 'idle') return;
    if (prefersReducedMotion()) {
      action();
      return;
    }

    actionRef.current = action;
    phaseRef.current = 'cover';
    setPhase('cover');

    const coverTimer = window.setTimeout(() => {
      const run = actionRef.current;
      actionRef.current = null;
      if (run) run();

      const rafFirst = window.requestAnimationFrame(() => {
        const rafSecond = window.requestAnimationFrame(() => {
          phaseRef.current = 'reveal';
          setPhase('reveal');

          const revealTimer = window.setTimeout(() => {
            phaseRef.current = 'idle';
            setPhase('idle');
            timeoutsRef.current = [];
            rafsRef.current = [];
          }, REVEAL_MS);

          timeoutsRef.current.push(revealTimer);
        });

        rafsRef.current.push(rafSecond);
      });

      rafsRef.current.push(rafFirst);
    }, COVER_MS);

    timeoutsRef.current.push(coverTimer);
  }, []);

  const value = useMemo<SplitTransitionContextValue>(
    () => ({ runSplitTransition }),
    [runSplitTransition],
  );

  return { phase, value };
}
