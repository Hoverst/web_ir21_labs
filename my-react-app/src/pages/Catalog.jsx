import { Search } from "lucide-react";
import { PRODUCTS } from "../data";
import ProductCard from "../components/ProductCard";
import "./catalog.css";

const makers = [...new Set(PRODUCTS.map((product) => product.maker))].sort(
  (a, b) => a.localeCompare(b),
);

export default function Catalog() {
  return (
    <main className="main catalog-page">
      <div className="container">
        <header className="catalog-head">
          <h1>Catalog</h1>
          <p>Pools, filters, covers and water care for every garden.</p>
        </header>

        <div className="catalog-filters" role="search">
          <label className="filter-field search-field">
            <span className="filter-label">Search</span>
            <span className="search-input-wrap">
              <Search size={16} aria-hidden="true" />
              <input
                type="search"
                placeholder="Search by name or description…"
              />
            </span>
          </label>

          <div className="filter-field price-field">
            <span className="filter-label" id="price-label">
              Price
            </span>
            <div
              className="price-inputs"
              role="group"
              aria-labelledby="price-label"
            >
              <input
                type="number"
                min="0"
                inputMode="decimal"
                placeholder="Min"
                aria-label="Minimum price"
              />
              <span className="price-separator">–</span>
              <input
                type="number"
                min="0"
                inputMode="decimal"
                placeholder="Max"
                aria-label="Maximum price"
              />
            </div>
          </div>

          <label className="filter-field maker-field">
            <span className="filter-label">Maker</span>
            <select className="maker-select" defaultValue="">
              <option value="">All makers</option>
              {makers.map((maker) => (
                <option key={maker} value={maker}>{maker}</option>
              ))}
            </select>
          </label>

          <div className="filter-actions">
            <button type="button" className="btn-solid">
              Apply
            </button>
            <button type="button" className="btn-ghost">
              Reset
            </button>
          </div>
        </div>

        <div className="catalog-grid">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </main>
  );
}
