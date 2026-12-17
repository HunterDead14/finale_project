import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { Product } from '../types/catalog';
import { formatPrice } from '../utils/format';

export type SortOption = 'featured' | 'price-desc' | 'price-asc';

const SORT_OPTIONS: SortOption[] = ['featured', 'price-desc', 'price-asc'];

function toNumber(value: string | null): number | null {
  if (value === null || value === '') return null;
  const number = Number(value);
  return Number.isNaN(number) ? null : number;
}

function isSortOption(value: string): value is SortOption {
  return (SORT_OPTIONS as string[]).includes(value);
}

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

export function useCatalogFilters(products: Product[] = []): CatalogFiltersResult {
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get('category') ?? 'all';
  const brands = searchParams.getAll('brand');
  const priceMin = toNumber(searchParams.get('min'));
  const priceMax = toNumber(searchParams.get('max'));
  const inStockOnly = searchParams.get('stock') === '1';
  const search = searchParams.get('q') ?? '';
  const sortParam = searchParams.get('sort') ?? 'featured';
  const sort: SortOption = isSortOption(sortParam) ? sortParam : 'featured';

  const update = (mutate: (next: URLSearchParams) => void) => {
    const next = new URLSearchParams(searchParams);
    mutate(next);
    setSearchParams(next, { replace: true });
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

  const resetAll = () => setSearchParams({}, { replace: true });

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    let list = products.filter((product) => {
      if (category !== 'all' && product.category !== category) return false;
      if (brands.length > 0 && !brands.includes(product.brand)) return false;
      if (inStockOnly && !product.inStock) return false;
      if (priceMin !== null && product.price < priceMin) return false;
      if (priceMax !== null && product.price > priceMax) return false;
      if (query) {
        const haystack = `${product.name} ${product.brand}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);

    return list;
  }, [brands, category, inStockOnly, priceMax, priceMin, products, search, sort]);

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
