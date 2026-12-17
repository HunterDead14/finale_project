import type { Product } from '../../types/catalog';

interface ProductSpecsProps {
  product: Product;
}

export function ProductSpecs({ product }: ProductSpecsProps) {
  return (
    <section className="product-specs" aria-labelledby="specs-title">
      <div className="section-head">
        <span className="eyebrow">Технічні дані</span>
        <h2 id="specs-title" className="section-title">
          Характеристики
        </h2>
      </div>
      <dl className="specs-table">
        {product.specs.map((spec) => (
          <div key={spec.label} className="spec-row">
            <dt>{spec.label}</dt>
            <dd>{spec.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
