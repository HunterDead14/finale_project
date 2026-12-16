import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { formatPrice } from '../utils/format';

const SORT_OPTIONS = ['featured', 'price-desc', 'price-asc'];

function toNumber(value) {
  if (value === null || value === '') return null;
  const number = Number(value);
  return Number.isNaN(number) ? null : number;
}

export function useCatalogFilters(products = []) {
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get('category') ?? 'all';
  const brands = searchParams.getAll('brand');
  const priceMin = toNumber(searchParams.get('min'));
  const priceMax = toNumber(searchParams.get('max'));
  const inStockOnly = searchParams.get('stock') === '1';
  const search = searchParams.get('q') ?? '';
  const sortParam = searchParams.get('sort') ?? 'featured';
  const sort = SORT_OPTIONS.includes(sortParam) ? sortParam : 'featured';

  const update = (mutate) => {
    const next = new URLSearchParams(searchParams);
    mutate(next);
    setSearchParams(next, { replace: true });
  };

  const setCategory = (value) =>
    update((next) => {
      if (value === 'all') next.delete('category');
      else next.set('category', value);
    });

  const toggleBrand = (brand) =>
    update((next) => {
      const current = next.getAll('brand');
      next.delete('brand');
      const updated = current.includes(brand)
        ? current.filter((item) => item !== brand)
        : [...current, brand];
      updated.forEach((item) => next.append('brand', item));
    });

  const setPrice = (key, value) =>
    update((next) => {
      if (value === '' || value === null) next.delete(key);
      else next.set(key, String(value));
    });

  const setInStockOnly = (value) =>
    update((next) => {
      if (value) next.set('stock', '1');
      else next.delete('stock');
    });

  const setSearch = (value) =>
    update((next) => {
      if (value.trim()) next.set('q', value);
      else next.delete('q');
    });

  const setSort = (value) =>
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

  const activeFilters = [];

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
