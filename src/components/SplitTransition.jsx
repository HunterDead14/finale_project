import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SplitTransitionContext, useSplitTransition } from '../context/SplitTransitionContext';
import { prefersReducedMotion } from '../utils/motion';

const COVER_MS = 330;
const REVEAL_MS = 700;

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

export function SplitTransitionProvider({ children }) {
  const [phase, setPhase] = useState('idle');
  const phaseRef = useRef('idle');
  const actionRef = useRef(null);
  const timeoutsRef = useRef([]);
  const rafsRef = useRef([]);

  const clearScheduled = useCallback(() => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    rafsRef.current.forEach((id) => window.cancelAnimationFrame(id));
    timeoutsRef.current = [];
    rafsRef.current = [];
  }, []);

  useEffect(() => clearScheduled, [clearScheduled]);

  const runSplitTransition = useCallback((action) => {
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

  const value = useMemo(() => ({ runSplitTransition }), [runSplitTransition]);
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

export function SplitLink({ to, onClick, children, ...rest }) {
  const navigate = useNavigate();
  const { runSplitTransition } = useSplitTransition();

  const handleClick = (event) => {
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
