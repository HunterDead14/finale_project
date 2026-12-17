import { useMemo, useSyncExternalStore } from 'react';

interface RouteState {
  pathname: string;
  search: string;
  params: Record<string, string>;
}

let routeState: RouteState = { pathname: '/', search: '', params: {} };
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return routeState;
}

function parseHref(href: string): { pathname: string; search: string } {
  const [pathnamePart, searchPart = ''] = href.split('?');
  return { pathname: pathnamePart || '/', search: searchPart };
}

export function resetNextNavigation(
  pathname = '/',
  search = '',
  params: Record<string, string> = {},
) {
  routeState = {
    pathname,
    search: search.startsWith('?') ? search.slice(1) : search,
    params,
  };
  emit();
}

const router = {
  push(href: string) {
    const { pathname, search } = parseHref(href);
    routeState = { ...routeState, pathname, search };
    emit();
  },
  replace(href: string) {
    const { pathname, search } = parseHref(href);
    routeState = { ...routeState, pathname, search };
    emit();
  },
  refresh() {},
  back() {},
  forward() {},
  prefetch() {},
};

export function useRouter() {
  return router;
}

export function usePathname() {
  return useSyncExternalStore(
    subscribe,
    () => routeState.pathname,
    () => routeState.pathname,
  );
}

export function useSearchParams() {
  const search = useSyncExternalStore(
    subscribe,
    () => routeState.search,
    () => routeState.search,
  );
  return useMemo(() => new URLSearchParams(search), [search]);
}

export function useParams<T extends Record<string, string | string[]>>() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot).params as T;
}
