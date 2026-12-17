export function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="home-hero-stage">
        <span className="eyebrow home-hero-eyebrow">N!KO Store · Київ</span>

        <h1 className="home-hero-title" id="home-hero-title">
          <span className="home-hero-title-mask">
            <span className="home-hero-title-line">Тиша. Час</span>
          </span>
          <span className="home-hero-title-mask">
            <span className="home-hero-title-line home-hero-title-line--accent">
              обрати свій звук.
            </span>
          </span>
        </h1>

        <figure className="home-hero-guitar">
          <img
            src="/images/hero/hero-telecaster-cutout.webp"
            alt="Електрогітара Fender Vintera II ’50s Telecaster у натуральному покритті"
            fetchPriority="high"
            decoding="async"
          />
        </figure>

        <p className="home-hero-model">Fender Vintera II ’50s Telecaster</p>
      </div>
    </section>
  );
}
