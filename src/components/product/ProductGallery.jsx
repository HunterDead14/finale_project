export function ProductGallery({ product }) {
  return (
    <figure className="product-gallery">
      <img src={product.image} alt={product.imageAlt} decoding="async" />
      <figcaption>N!KO Atelier · приватна колекція 2026</figcaption>
    </figure>
  );
}
