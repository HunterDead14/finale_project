import { useState } from 'react';
import { Search } from 'lucide-react';
import { ActiveFilters } from '../components/catalog/ActiveFilters';
import { CatalogSkeleton } from '../components/catalog/CatalogSkeleton';
import { EmptyState } from '../components/ui/EmptyState';
import { ErrorState } from '../components/ui/ErrorState';
import { FilterRail } from '../components/catalog/FilterRail';
import { ProductCard } from '../components/catalog/ProductCard';
import { Select, type SelectOption } from '../components/ui/Select';
import { useCatalogFilters } from '../hooks/useCatalogFilters';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProducts } from '../hooks/useProducts';
import type { Product } from '../types/catalog';
import { formatModels } from '../utils/format';

const SORT_OPTIONS: SelectOption[] = [
  { value: 'featured', label: 'За вибором куратора' },
  { value: 'price-desc', label: 'Спочатку дорожчі' },
  { value: 'price-asc', label: 'Спочатку дешевші' },
];

const EMPTY_PRODUCTS: Product[] = [];

export default function CatalogPage() {
  useDocumentTitle('Колекція');
  const { status, data, error, retry } = useProducts();
  const products = data?.items ?? EMPTY_PRODUCTS;
  const filters = useCatalogFilters(products);
  const { filteredProducts, search, setSearch, sort, setSort, resetAll } = filters;
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  if (status === 'loading') {
    return <CatalogSkeleton />;
  }

  if (status === 'error' || !data) {
    return (
      <div className="catalog-shell">
        <div className="catalog-head">
          <div className="catalog-title-group">
            <h1 className="catalog-h1">Колекція</h1>
          </div>
        </div>
        <ErrorState title="Не вдалося завантажити колекцію." text={error} onRetry={retry} />
      </div>
    );
  }

  return (
    <div className="catalog-shell">
      <div className="catalog-head">
        <div className="catalog-title-group">
          <h1 className="catalog-h1">Колекція</h1>
          <span className="catalog-count" aria-live="polite">
            {formatModels(filteredProducts.length)}
          </span>
        </div>

        <Select
          id="sort-select"
          className="sort-control"
          label="Сортування"
          value={sort}
          options={SORT_OPTIONS}
          onChange={setSort}
        />
      </div>

      <label className="search-inline catalog-mobile-search">
        <Search size={16} aria-hidden="true" />
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Пошук моделі..."
          aria-label="Пошук інструментів"
          autoComplete="off"
        />
      </label>

      <div className="catalog-mobile-toolbar">
        <button
          type="button"
          className="btn-secondary mobile-filter-toggle"
          onClick={() => setIsFiltersOpen((value) => !value)}
          aria-expanded={isFiltersOpen}
          aria-controls="catalog-filters"
        >
          {isFiltersOpen ? 'Згорнути фільтри' : 'Фільтри'}
        </button>
      </div>

      <div className="catalog-workspace">
        <div id="catalog-filters" className={`filter-rail-wrap${isFiltersOpen ? ' is-open' : ''}`}>
          <FilterRail filters={filters} meta={data} />
        </div>

        <section aria-label="Список інструментів">
          <ActiveFilters filters={filters} />

          {filteredProducts.length === 0 ? (
            <EmptyState
              title="Тиша. Інструментів не знайдено."
              text="Змініть параметри фільтра або очистіть вибір."
              actionLabel="Очистити все"
              onAction={resetAll}
            />
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
