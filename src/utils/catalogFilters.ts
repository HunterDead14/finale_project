import type { Product } from '../types/catalog';

export type SortOption = 'featured' | 'price-desc' | 'price-asc';

const SORT_OPTIONS: SortOption[] = ['featured', 'price-desc', 'price-asc'];

export interface CatalogFilterCriteria {
  category: string;
  brands: string[];
  priceMin: number | null;
  priceMax: number | null;
  inStockOnly: boolean;
  search: string;
  sort: SortOption;
}

export function parseFilterNumber(value: string | null): number | null {
  if (value === null || value === '') return null;
  const number = Number(value);
  return Number.isNaN(number) ? null : number;
}

export function parseSortOption(value: string | null): SortOption {
  const sortParam = value ?? 'featured';
  return (SORT_OPTIONS as string[]).includes(sortParam) ? (sortParam as SortOption) : 'featured';
}

/** Чиста функція фільтрації та сортування каталогу — легко тестувати окремо від URL. */
export function filterCatalogProducts(
  products: Product[],
  { category, brands, priceMin, priceMax, inStockOnly, search, sort }: CatalogFilterCriteria,
): Product[] {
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
}
