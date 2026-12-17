import { useMemo } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type { Product } from '../types/catalog';
import {
  filterCatalogProducts,
  parseFilterNumber,
  parseSortOption,
  type SortOption,
} from '../utils/catalogFilters';
import { formatPrice } from '../utils/format';

export type { SortOption };

export interface ActiveFilter {
  key: string;
  label: string;
  onRemove: () => void;
}

export interface CatalogFiltersResult {
  category: string;
  brands: string[];
  priceMin: number | null;
  priceMax: number | null;
  inStockOnly: boolean;
  search: string;
  sort: SortOption;
  filteredProducts: Product[];
  activeFilters: ActiveFilter[];
  setCategory: (value: string) => void;
  toggleBrand: (brand: string) => void;
  setPrice: (key: 'min' | 'max', value: string | number | null) => void;
  setInStockOnly: (value: boolean) => void;
  setSearch: (value: string) => void;
  setSort: (value: string) => void;
  resetAll: () => void;
}

/**
 * Стан фільтрів каталогу живе в URL (useSearchParams).
 * Хук лише читає/оновлює query-параметри й делегує фільтрацію чистій функції.
 */
export function useCatalogFilters(products: Product[] = []): CatalogFiltersResult {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const category = searchParams.get('category') ?? 'all';
  const brands = searchParams.getAll('brand');
  const priceMin = parseFilterNumber(searchParams.get('min'));
  const priceMax = parseFilterNumber(searchParams.get('max'));
  const inStockOnly = searchParams.get('stock') === '1';
  const search = searchParams.get('q') ?? '';
  const sort = parseSortOption(searchParams.get('sort'));

  const update = (mutate: (next: URLSearchParams) => void) => {
    const next = new URLSearchParams(searchParams.toString());
    mutate(next);
    const query = next.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const setCategory = (value: string) =>
    update((next) => {
      if (value === 'all') next.delete('category');
      else next.set('category', value);
    });

  const toggleBrand = (brand: string) =>
    update((next) => {
      const current = next.getAll('brand');
      next.delete('brand');
      const updated = current.includes(brand)
        ? current.filter((item) => item !== brand)
        : [...current, brand];
      updated.forEach((item) => next.append('brand', item));
    });

  const setPrice = (key: 'min' | 'max', value: string | number | null) =>
    update((next) => {
      if (value === '' || value === null) next.delete(key);
      else next.set(key, String(value));
    });

  const setInStockOnly = (value: boolean) =>
    update((next) => {
      if (value) next.set('stock', '1');
      else next.delete('stock');
    });

  const setSearch = (value: string) =>
    update((next) => {
      if (value.trim()) next.set('q', value);
      else next.delete('q');
    });

  const setSort = (value: string) =>
    update((next) => {
      if (value === 'featured') next.delete('sort');
      else next.set('sort', value);
    });

  const resetAll = () => router.replace(pathname, { scroll: false });

  const filteredProducts = useMemo(
    () =>
      filterCatalogProducts(products, {
        category,
        brands,
        priceMin,
        priceMax,
        inStockOnly,
        search,
        sort,
      }),
    [brands, category, inStockOnly, priceMax, priceMin, products, search, sort],
  );

  const activeFilters: ActiveFilter[] = [];

  if (category !== 'all') {
    activeFilters.push({
      key: `category-${category}`,
      label: category,
      onRemove: () => setCategory('all'),
    });
  }

  brands.forEach((brand) => {
    activeFilters.push({
      key: `brand-${brand}`,
      label: brand,
      onRemove: () => toggleBrand(brand),
    });
  });

  if (inStockOnly) {
    activeFilters.push({
      key: 'stock',
      label: 'У шоурумі Київ',
      onRemove: () => setInStockOnly(false),
    });
  }

  if (priceMin !== null) {
    activeFilters.push({
      key: 'min',
      label: `Від ${formatPrice(priceMin)}`,
      onRemove: () => setPrice('min', ''),
    });
  }

  if (priceMax !== null) {
    activeFilters.push({
      key: 'max',
      label: `До ${formatPrice(priceMax)}`,
      onRemove: () => setPrice('max', ''),
    });
  }

  if (search.trim()) {
    activeFilters.push({
      key: 'search',
      label: `«${search.trim()}»`,
      onRemove: () => setSearch(''),
    });
  }

  return {
    category,
    brands,
    priceMin,
    priceMax,
    inStockOnly,
    search,
    sort,
    filteredProducts,
    activeFilters,
    setCategory,
    toggleBrand,
    setPrice,
    setInStockOnly,
    setSearch,
    setSort,
    resetAll,
  };
}
