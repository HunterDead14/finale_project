import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from 'react';

interface MockLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string | { pathname?: string; search?: string };
  children?: ReactNode;
  prefetch?: boolean;
  replace?: boolean;
  scroll?: boolean;
}

const MockLink = forwardRef<HTMLAnchorElement, MockLinkProps>(function MockLink(
  { href, children, prefetch: _prefetch, replace: _replace, scroll: _scroll, ...rest },
  ref,
) {
  const url = typeof href === 'string' ? href : `${href.pathname ?? ''}${href.search ?? ''}`;

  return (
    <a ref={ref} href={url} {...rest}>
      {children}
    </a>
  );
});

export default MockLink;
