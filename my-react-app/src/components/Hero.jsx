
export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Dive Into Summer With Pools For Every Yard</h1>
        <p>
          Frame and inflatable pools, filters, covers and everything for crystal
          clear water. Pick the size that fits your garden.
        </p>
        <a href="/shop" className="btn-outline btn-light">Show More</a>
      </div>

      <div className="hero-art" aria-hidden="true">
        <img src="/images/frame-pool.jpg" alt="" />
      </div>
    </section> 
  );
}
