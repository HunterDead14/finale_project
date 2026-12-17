import { ArrowLeft, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '../../types/catalog';
import { formatPrice } from '../../utils/format';
import { ProductGallery } from './ProductGallery';
import { ProductPurchase } from './ProductPurchase';
import { ProductSpecs } from './ProductSpecs';
import { RelatedProducts } from './RelatedProducts';

interface ProductDetailsProps {
  product: Product;
  related: Product[];
}

export function ProductDetails({ product, related }: ProductDetailsProps) {
  return (
    <div className="page-shell product-page">
      <nav className="breadcrumbs" aria-label="Навігаційний ланцюжок">
        <Link to="/catalog">Колекція</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <div className="product-layout">
        <ProductGallery product={product} />

        <div className="product-info">
          <span className="product-brand">{product.brand}</span>
          <h1 className="product-title">{product.name}</h1>

          <div className="product-rating">
            <Star size={14} fill="currentColor" aria-hidden="true" />
            <span>{product.rating}</span>
            <span className="product-rating-muted">· {product.reviewCount} відгуків</span>
          </div>

          <div className="product-price-row">
            <span className="product-price">{formatPrice(product.price)}</span>
            <span className={`product-stock${product.inStock ? '' : ' is-order'}`}>
              {product.inStock ? 'В наявності · шоурум Київ' : 'Під замовлення · 4–6 тижнів'}
            </span>
          </div>

          <p className="product-description">{product.description}</p>

          {product.finishes.length > 0 && (
            <div className="product-block">
              <span className="product-block-label">Доступні покриття</span>
              <ul className="finish-list">
                {product.finishes.map((finish) => (
                  <li key={finish}>{finish}</li>
                ))}
              </ul>
            </div>
          )}

          <ProductPurchase product={product} />

          <div className="product-assurance">
            <details>
              <summary>Доставка і повернення</summary>
              <p>
                Доставка Новою поштою по Україні — 1–2 дні. Безкоштовно від 5 000 ₴. Повернення
                протягом 14 днів за умови збереження товарного вигляду.
              </p>
            </details>
            <details>
              <summary>Приватний показ</summary>
              <p>
                Запишіться на прослуховування в шоурумі: Київ, вул. Антоновича, 14. Наш консультант
                підготує інструмент до вашого візиту.
              </p>
            </details>
          </div>

          <Link to="/catalog" className="back-link">
            <ArrowLeft size={14} aria-hidden="true" /> Повернутися до колекції
          </Link>
        </div>
      </div>

      <ProductSpecs product={product} />
      <RelatedProducts products={related} />
    </div>
  );
}
