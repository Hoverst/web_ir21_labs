import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { useProducts } from "../context/ProductsContext";
import filterProducts from "../utils/filterProducts";
import ProductCard from "../components/ProductCard";
import "./catalog.css";

const INITIAL_VISIBLE = 3;
const SHOW_MORE_COUNT = 3;
const EMPTY_FILTERS = { q: "", min: "", max: "", maker: "" };

function parseFilters(searchParams) {
  return {
    q: searchParams.get("q") ?? "",
    min: searchParams.get("min") ?? "",
    max: searchParams.get("max") ?? "",
    maker: searchParams.get("maker") ?? "",
  };
}

export default function Catalog() {
  const { products } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const makers = [...new Set(products.map((product) => product.maker).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b),
  );

  const searchKey = searchParams.toString();
  const appliedFilters = parseFilters(searchParams);
  const filteredProducts = filterProducts(products, appliedFilters);

  const [draft, setDraft] = useState(() => parseFilters(searchParams));
  const [syncedKey, setSyncedKey] = useState(searchKey);
  const [visibleItems, setVisibleItems] = useState(() =>
    filteredProducts.slice(0, INITIAL_VISIBLE),
  );

  if (syncedKey !== searchKey) {
    setSyncedKey(searchKey);
    setDraft(parseFilters(new URLSearchParams(searchKey)));
    setVisibleItems(filteredProducts.slice(0, INITIAL_VISIBLE));
  }

  const minValue = draft.min === "" ? null : Number(draft.min);
  const maxValue = draft.max === "" ? null : Number(draft.max);
  const hasNegativePrice =
    (minValue !== null && Number.isFinite(minValue) && minValue < 0) ||
    (maxValue !== null && Number.isFinite(maxValue) && maxValue < 0);
  const hasRangeError =
    minValue !== null &&
    maxValue !== null &&
    Number.isFinite(minValue) &&
    Number.isFinite(maxValue) &&
    minValue > maxValue;
  const priceErrorMessage = hasNegativePrice
    ? "Price cannot be negative."
    : hasRangeError
      ? "Min price cannot be greater than max price."
      : "";
  const hasPriceError = priceErrorMessage !== "";

  const visibleIds = new Set(visibleItems.map((product) => product.id));
  const hasMore = filteredProducts.some(
    (product) => !visibleIds.has(product.id),
  );

  const updateDraft = (field, value) => {
    setDraft((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (hasPriceError) {
      return;
    }

    const next = new URLSearchParams();
    const query = draft.q.trim();
    const min = draft.min.trim();
    const max = draft.max.trim();

    if (query) {
      next.set("q", query);
    }
    if (min !== "") {
      next.set("min", min);
    }
    if (max !== "") {
      next.set("max", max);
    }
    if (draft.maker) {
      next.set("maker", draft.maker);
    }

    setSearchParams(next);
    setVisibleItems(
      filterProducts(products, parseFilters(next)).slice(0, INITIAL_VISIBLE),
    );
  };

  const handleReset = () => {
    setDraft({ ...EMPTY_FILTERS });
    setSearchParams({});
    setVisibleItems(
      filterProducts(products, EMPTY_FILTERS).slice(0, INITIAL_VISIBLE),
    );
  };

  const handleShowMore = () => {
    setVisibleItems((current) => {
      const shownIds = new Set(current.map((product) => product.id));
      const remaining = filteredProducts.filter(
        (product) => !shownIds.has(product.id),
      );

      if (remaining.length === 0) {
        return current;
      }

      const pool = [...remaining];
      const count = Math.min(SHOW_MORE_COUNT, pool.length);
      const batch = [];

      for (let index = 0; index < count; index += 1) {
        const randomIndex = Math.floor(Math.random() * pool.length);
        batch.push(pool.splice(randomIndex, 1)[0]);
      }

      return [...current, ...batch];
    });
  };

  return (
    <main className="main catalog-page">
      <div className="container">
        <header className="catalog-head">
          <h1>Catalog</h1>
          <p>Pools, filters, covers and water care for every garden.</p>
        </header>

        <form className="catalog-filters" onSubmit={handleSubmit} role="search">
          <label className="filter-field search-field">
            <span className="filter-label">Search</span>
            <span className="search-input-wrap">
              <Search size={16} aria-hidden="true" />
              <input
                type="search"
                value={draft.q}
                placeholder="Search by name or description…"
                onChange={(event) => updateDraft("q", event.target.value)}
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
                value={draft.min}
                onChange={(event) => updateDraft("min", event.target.value)}
              />
              <span className="price-separator">–</span>
              <input
                type="number"
                min="0"
                inputMode="decimal"
                placeholder="Max"
                aria-label="Maximum price"
                value={draft.max}
                onChange={(event) => updateDraft("max", event.target.value)}
              />
            </div>
            {priceErrorMessage && (
              <p className="filter-error" role="alert">
                {priceErrorMessage}
              </p>
            )}
          </div>

          <label className="filter-field maker-field">
            <span className="filter-label">Maker</span>
            <select
              className="maker-select"
              value={draft.maker}
              onChange={(event) => updateDraft("maker", event.target.value)}
            >
              <option value="">All makers</option>
              {makers.map((maker) => (
                <option key={maker} value={maker}>{maker}</option>
              ))}
            </select>
          </label>

          <div className="filter-actions">
            <button
              type="submit"
              className="btn-solid"
              disabled={hasPriceError}
            >
              Apply
            </button>
            <button type="button" className="btn-ghost" onClick={handleReset}>
              Reset
            </button>
          </div>
        </form>

        {filteredProducts.length > 0 ? (
          <>
            <div className="catalog-grid">
              {visibleItems.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {hasMore && (
              <div className="catalog-more">
                <button
                  type="button"
                  className="btn-outline"
                  onClick={handleShowMore}
                >
                  Show more
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="catalog-empty">
            <h2>No products match these filters</h2>
            <p>Try another search or reset the filters to see everything.</p>
            <button type="button" className="btn-outline" onClick={handleReset}>
              Reset filters
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
