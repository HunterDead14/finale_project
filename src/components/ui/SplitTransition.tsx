import type { ComponentProps, MouseEvent, ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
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

type SplitLinkProps = Omit<ComponentProps<typeof Link>, 'href'> & {
  href: string;
};

export function SplitLink({ href, onClick, children, ...rest }: SplitLinkProps) {
  const router = useRouter();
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
    runSplitTransition(() => router.push(href));
  };

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
