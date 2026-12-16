import { X } from 'lucide-react';

export function ActiveFilters({ filters }) {
  const { activeFilters, resetAll } = filters;

  if (activeFilters.length === 0) return null;

  return (
    <div className="active-filters-bar" role="group" aria-label="Активні фільтри">
      {activeFilters.map((filter) => (
        <button
          key={filter.key}
          type="button"
          className="filter-chip"
          onClick={filter.onRemove}
          aria-label={`Прибрати фільтр ${filter.label}`}
        >
          <span>{filter.label}</span>
          <X size={12} aria-hidden="true" />
        </button>
      ))}
      <button type="button" className="clear-all-btn" onClick={resetAll}>
        Очистити все
      </button>
    </div>
  );
}
