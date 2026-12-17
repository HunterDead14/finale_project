import type { Product } from '../../types/catalog';
import { ProductCard } from '../catalog/ProductCard';

interface RelatedProductsProps {
  products: Product[];
}

export function RelatedProducts({ products }: RelatedProductsProps) {
  if (products.length === 0) return null;

  return (
    <section className="related-section" aria-labelledby="related-title">
      <div className="section-head">
        <span className="eyebrow">З тієї ж колекції</span>
        <h2 id="related-title" className="section-title">
          Схожі інструменти
        </h2>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
