import type { Product } from '../../types/catalog';

interface ProductGalleryProps {
  product: Product;
}

export function ProductGallery({ product }: ProductGalleryProps) {
  return (
    <figure className="product-gallery">
      <img src={product.image} alt={product.imageAlt} decoding="async" />
      <figcaption>N!KO Atelier · приватна колекція 2026</figcaption>
    </figure>
  );
}
