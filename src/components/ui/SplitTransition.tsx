import type { ComponentProps, MouseEvent, ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SplitTransitionContext, useSplitTransition } from '../../context/SplitTransitionContext';
import { useSplitTransitionController } from '../../hooks/useSplitTransitionController';
import { prefersReducedMotion } from '../../utils/motion';
import { SplitOverlay } from './SplitOverlay';

export function SplitTransitionProvider({ children }: { children: ReactNode }) {
  const { phase, value } = useSplitTransitionController();

  return (
    <SplitTransitionContext.Provider value={value}>
      {children}
      <SplitOverlay phase={phase} />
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
