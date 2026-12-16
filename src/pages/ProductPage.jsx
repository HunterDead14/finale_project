import { useState } from 'react';
import { ArrowLeft, Heart, Star } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ErrorState } from '../components/ErrorState';
import { PageLoader } from '../components/PageLoader';
import { ProductCard } from '../components/ProductCard';
import { QuantityStepper } from '../components/QuantityStepper';
import { products } from '../data/products';
import { useProduct } from '../hooks/useProduct';
import { useCartStore } from '../store/cartStore';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFavoritesStore } from '../store/favoritesStore';
import { useUiStore } from '../store/uiStore';
import { formatPrice } from '../utils/format';
import NotFoundPage from './NotFoundPage';

function ProductDetails({ product }) {
  const [qty, setQty] = useState(1);
  const addItem = useCartStore((state) => state.addItem);
  const showToast = useUiStore((state) => state.showToast);
  const isSaved = useFavoritesStore((state) => state.ids.includes(product.id));
  const toggleFavorite = useFavoritesStore((state) => state.toggle);

  const related = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);

  const handleAdd = () => {
    addItem(product.id, qty);
    showToast('Додано до кошика');
  };

  const handleFavorite = () => {
    toggleFavorite(product.id);
    showToast(isSaved ? 'Прибрано з обраного' : 'Додано в обране');
  };

  return (
    <div className="page-shell product-page">
      <nav className="breadcrumbs" aria-label="Навігаційний ланцюжок">
        <Link to="/catalog">Колекція</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <div className="product-layout">
        <figure className="product-gallery">
          <img src={product.image} alt={product.imageAlt} decoding="async" />
          <figcaption>N!KO Atelier · приватна колекція 2026</figcaption>
        </figure>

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

          <div className="product-buy">
            <QuantityStepper
              qty={qty}
              onDecrement={() => setQty((value) => Math.max(1, value - 1))}
              onIncrement={() => setQty((value) => value + 1)}
              label="Кількість інструментів"
            />
            <button type="button" className="btn-primary product-add" onClick={handleAdd}>
              Додати до кошика
            </button>
            <button
              type="button"
              className={`product-fav${isSaved ? ' is-saved' : ''}`}
              onClick={handleFavorite}
              aria-pressed={isSaved}
              aria-label={
                isSaved ? `Прибрати ${product.name} з обраного` : `Додати ${product.name} в обране`
              }
            >
              <Heart size={18} fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" />
            </button>
          </div>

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

      {related.length > 0 && (
        <section className="related-section" aria-labelledby="related-title">
          <div className="section-head">
            <span className="eyebrow">З тієї ж колекції</span>
            <h2 id="related-title" className="section-title">
              Схожі інструменти
            </h2>
          </div>
          <div className="product-grid">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default function ProductPage() {
  const { id } = useParams();
  const { status, product, error, retry } = useProduct(id);

  let pageTitle = 'Інструмент не знайдено';
  if (status === 'loading') pageTitle = 'Завантаження інструмента';
  else if (product) pageTitle = product.name;

  useDocumentTitle(pageTitle);

  if (status === 'loading') {
    return (
      <div className="page-shell product-page">
        <PageLoader label="Завантажуємо інструмент…" />
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="page-shell product-page">
        <ErrorState title="Не вдалося завантажити інструмент." text={error} onRetry={retry} />
      </div>
    );
  }

  if (!product) {
    return <NotFoundPage />;
  }

  return <ProductDetails key={product.id} product={product} />;
}
