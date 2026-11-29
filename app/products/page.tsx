import ProductsBrowser from "@/components/ProductsBrowser";

export default function ProductsPage() {
  return (
    <div className="page-shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">A LITTLE BETTER, EVERY DAY</p>
          <h1>Good finds for<br /><em>everyday living.</em></h1>
          <p>Discover practical picks for your desk, your day and everything in between.</p>
          <a href="#catalog" className="button hero-button">Shop the collection</a>
        </div>
        <div className="hero-art" aria-label="A selection of everyday lifestyle products">
          <div className="hero-art-card hero-art-card-one">✦<span>Simple things.<br />Good living.</span></div>
          <div className="hero-art-card hero-art-card-two">EVERYDAY<br />ESSENTIALS</div>
          <div className="hero-orbit" />
        </div>
      </section>
      <section id="catalog" className="catalog-section">
        <ProductsBrowser />
      </section>
    </div>
  );
}
