import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (event) => {
    event.preventDefault();
    navigate("/catalog?q=" + encodeURIComponent(query.trim()));
  };

  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Dive Into Summer With Pools For Every Yard</h1>
        <p>
          Frame and inflatable pools, filters, covers and everything for crystal
          clear water. Pick the size that fits your garden.
        </p>

        <form className="hero-search" onSubmit={handleSearch} role="search">
          <input
            type="search"
            value={query}
            placeholder="Search pools, filters, covers…"
            aria-label="Search products"
            onChange={(event) => setQuery(event.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        <a
          className="btn-outline btn-light"
          href="#you-may-like"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('you-may-like')?.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            });
          }}
        >You may like</a>
      </div>

      <div className="hero-art" aria-hidden="true">
        <img src="/images/water-main.jpg" alt="" />
      </div>
    </section>
  );
}
