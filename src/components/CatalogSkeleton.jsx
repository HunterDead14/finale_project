const FILTER_GROUPS = [
  { id: 'category', rows: 4 },
  { id: 'brand', rows: 5 },
  { id: 'price', rows: 2 },
  { id: 'stock', rows: 1 },
];

const CARD_IDS = ['card-1', 'card-2', 'card-3', 'card-4', 'card-5', 'card-6'];

export function CatalogSkeleton() {
  return (
    <div className="catalog-shell catalog-skeleton" aria-busy="true">
      <div className="catalog-head">
        <div className="catalog-title-group">
          <span className="skeleton skeleton-title" />
          <span className="skeleton skeleton-count" />
        </div>
        <span className="skeleton skeleton-sort" />
      </div>

      <div className="catalog-workspace" aria-hidden="true">
        <div className="catalog-skeleton-rail">
          {FILTER_GROUPS.map((group) => (
            <div className="skeleton-group" key={group.id}>
              <span className="skeleton skeleton-line skeleton-line--sm" />
              {Array.from({ length: group.rows }, (_, row) => (
                <span className="skeleton skeleton-line" key={`${group.id}-row-${row + 1}`} />
              ))}
            </div>
          ))}
        </div>

        <div className="product-grid">
          {CARD_IDS.map((cardId) => (
            <div className="product-card skeleton-card" key={cardId} aria-hidden="true">
              <div className="skeleton skeleton-media" />
              <div className="skeleton skeleton-line skeleton-line--sm" />
              <div className="skeleton skeleton-line skeleton-line--lg" />
              <div className="skeleton skeleton-line skeleton-line--price" />
            </div>
          ))}
        </div>
      </div>

      <p className="visually-hidden" role="status">
        Завантажуємо колекцію…
      </p>
    </div>
  );
}
