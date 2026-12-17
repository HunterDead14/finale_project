import type { CatalogFiltersResult } from '../../hooks/useCatalogFilters';
import type { ProductsResponse } from '../../types/catalog';

interface FilterRailProps {
  filters: CatalogFiltersResult;
  meta: ProductsResponse;
}

export function FilterRail({ filters, meta }: FilterRailProps) {
  const {
    category,
    brands,
    priceMin,
    priceMax,
    inStockOnly,
    setCategory,
    toggleBrand,
    setPrice,
    setInStockOnly,
  } = filters;
  const { categories, brands: brandOptions, categoryCounts } = meta;

  return (
    <aside className="filter-rail" aria-label="Фільтри каталогу">
      <div className="filter-group">
        <h2 className="filter-heading">Категорія</h2>
        <ul className="category-list">
          {categories.map((item) => (
            <li key={item.value}>
              <button
                type="button"
                className={`category-btn${category === item.value ? ' is-active' : ''}`}
                onClick={() => setCategory(item.value)}
                aria-pressed={category === item.value}
              >
                <span>{item.label}</span>
                <span className="cat-count">{categoryCounts[item.value] ?? 0}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="filter-group">
        <h2 className="filter-heading">Бренд</h2>
        <div className="check-list">
          {brandOptions.map((brand) => (
            <label className="check-item" key={brand}>
              <input
                type="checkbox"
                value={brand}
                checked={brands.includes(brand)}
                onChange={() => toggleBrand(brand)}
              />
              <span className="check-box" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="5 13 10 18 19 6" />
                </svg>
              </span>
              <span>{brand}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h2 className="filter-heading">Ціна, ₴</h2>
        <div className="price-inputs">
          <div className="price-field">
            <label htmlFor="price-min">Від</label>
            <input
              id="price-min"
              type="number"
              inputMode="numeric"
              placeholder="80 000"
              min="0"
              step="5000"
              value={priceMin ?? ''}
              onChange={(event) => setPrice('min', event.target.value)}
            />
          </div>
          <div className="price-field">
            <label htmlFor="price-max">До</label>
            <input
              id="price-max"
              type="number"
              inputMode="numeric"
              placeholder="170 000"
              min="0"
              step="5000"
              value={priceMax ?? ''}
              onChange={(event) => setPrice('max', event.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="filter-group">
        <h2 className="filter-heading">Наявність</h2>
        <label className="check-item">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(event) => setInStockOnly(event.target.checked)}
          />
          <span className="check-box" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="5 13 10 18 19 6" />
            </svg>
          </span>
          <span>У шоурумі Київ</span>
        </label>
      </div>
    </aside>
  );
}
