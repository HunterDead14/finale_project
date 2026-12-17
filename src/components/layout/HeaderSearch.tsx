import type { ChangeEvent } from 'react';
import { Search } from 'lucide-react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';

export function HeaderSearch() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const isCatalog = location.pathname === '/catalog';
  const value = isCatalog ? (searchParams.get('q') ?? '') : '';

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const next = new URLSearchParams(isCatalog ? searchParams : undefined);
    const nextValue = event.target.value;

    if (nextValue) next.set('q', nextValue);
    else next.delete('q');

    navigate({ pathname: '/catalog', search: next.toString() }, { replace: isCatalog });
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
