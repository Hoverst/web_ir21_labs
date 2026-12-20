
export default function Categories() {
  return (
    <section className="categories" aria-label="Categories">
      <a href="/shop" className="cat cat-large">
        <img src="/images/frame-pool.jpg" alt="" className="cat-art" />
        <div className="cat-text">
          <h3>Frame Pools</h3>
          <span className="cat-sub">Summer 2026</span>
          <span className="tag">Popular</span>
        </div>
      </a>

      <a href="/shop" className="cat cat-light">
        <div className="cat-text">
          <span className="cat-count">24 items</span>
          <h3>Bestsellers</h3>
        </div>
      </a>

      <a href="/shop" className="cat cat-dark">
        <img src="/images/water-pool.jpg" alt="" className="cat-art" />
        <div className="cat-text">
          <span className="tag">New</span>
          <h3>Inflatable</h3>
        </div>
      </a>

      <a href="/shop" className="cat cat-wide">
        <img src="/images/pump.jpg" alt="" className="cat-art" />  
        <div className="cat-text">
          <span className="tag">New</span>
          <h3>Filters & Pumps</h3>
        </div>
      </a>
    </section>
  );
}
