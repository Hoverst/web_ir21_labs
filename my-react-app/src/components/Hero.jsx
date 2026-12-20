export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Dive Into Summer With Pools For Every Yard</h1>
        <p>
          Frame and inflatable pools, filters, covers and everything for crystal
          clear water. Pick the size that fits your garden.
        </p>

        <div className="hero-search" role="search">
          <input
            type="search"
            placeholder="Search pools, filters, covers…"
            aria-label="Search products"
          />
          <button type="button">Search</button>
        </div>

        <button type="button" className="btn-outline btn-light">
          You may like
        </button>
      </div>

      <div className="hero-art" aria-hidden="true">
        <img src="/images/water-main.jpg" alt="" />
      </div>
    </section>
  );
}
