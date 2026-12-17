import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  SplitTransitionContext,
  useSplitTransition,
  type SplitTransitionContextValue,
} from '../../context/SplitTransitionContext';
import { prefersReducedMotion } from '../../utils/motion';

const COVER_MS = 330;
const REVEAL_MS = 700;

type SplitPhase = 'idle' | 'cover' | 'reveal';

function SplitStage() {
  return (
    <div className="split-stage">
      <span className="split-orb" aria-hidden="true" />
      <span className="split-logo-word">
        N<span>!</span>KO
      </span>
      <span className="split-logo-sub">STORE</span>
    </div>
  );
}

export function SplitTransitionProvider({ children }: { children: ReactNode }) {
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
  const overlayState = phase === 'idle' ? '' : ` is-${phase}`;

  return (
    <SplitTransitionContext.Provider value={value}>
      {children}
      <div className={`split-overlay${overlayState}`} aria-hidden="true">
        <div className="split-panel split-panel--left">
          <SplitStage />
        </div>
        <div className="split-panel split-panel--right">
          <SplitStage />
        </div>
        <span className="split-seam" />
      </div>
    </SplitTransitionContext.Provider>
  );
}

type SplitLinkProps = ComponentProps<typeof Link>;

export function SplitLink({ to, onClick, children, ...rest }: SplitLinkProps) {
  const navigate = useNavigate();
  const { runSplitTransition } = useSplitTransition();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(event);
    if (event.defaultPrevented) return;
    if (event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (rest.target && rest.target !== '_self') return;
    if (rest.download !== undefined) return;
    if (prefersReducedMotion()) return;

    event.preventDefault();
    runSplitTransition(() => navigate(to));
  };

  return (
    <Link to={to} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
