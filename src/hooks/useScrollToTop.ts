import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function useScrollToTop(): void {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
}
