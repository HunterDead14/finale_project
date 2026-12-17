const BRANDS = ['FENDER', 'GIBSON', 'YAMAHA', 'NEUMANN', 'LUDWIG', 'ROLAND', 'BOSS', 'AKG'];
const MARQUEE_COPIES = 6;

const marqueeItems = [0, 1].flatMap((half) =>
  Array.from({ length: MARQUEE_COPIES }, (_, copy) =>
    BRANDS.map((brand) => ({
      key: `${half}-${copy}-${brand}`,
      brand,
      decorative: half > 0 || copy > 0,
    })),
  ).flat(),
);

export function HomeBrandMarquee() {
  return (
    <div className="brand-marquee" role="group" aria-label="Бренди в колекції">
      <div className="marquee-track">
        {marqueeItems.map((item) => (
          <span
            className="marquee-item"
            key={item.key}
            aria-hidden={item.decorative ? 'true' : undefined}
          >
            {item.brand}
            <i aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
