'use client';

import type { ChangeEvent } from 'react';
import { Search } from 'lucide-react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

export function HeaderSearch() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const isCatalog = pathname === '/catalog';
  const value = isCatalog ? (searchParams.get('q') ?? '') : '';

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const next = new URLSearchParams(isCatalog ? searchParams.toString() : undefined);
    const nextValue = event.target.value;

    if (nextValue) next.set('q', nextValue);
    else next.delete('q');

    const query = next.toString();
    const url = query ? `/catalog?${query}` : '/catalog';

    if (isCatalog) router.replace(url, { scroll: false });
    else router.push(url);
  };

  return (
    <label className="search-inline">
      <Search size={16} aria-hidden="true" />
      <input
        type="search"
        value={value}
        onChange={handleChange}
        placeholder="Пошук моделі..."
        aria-label="Пошук інструментів"
        autoComplete="off"
      />
    </label>
  );
}
