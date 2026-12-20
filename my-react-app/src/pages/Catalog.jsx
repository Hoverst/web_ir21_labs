import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { useProducts } from "../context/productsContext";
import { getProducts } from "../api/products";
import getApiErrorMessage from "../utils/getApiErrorMessage";
import filterProducts from "../utils/filterProducts";
import useDebouncedValue from "../hooks/useDebouncedValue";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import StateMessage from "../components/StateMessage";
import "./catalog.css";

const INITIAL_VISIBLE = 3;
const SHOW_MORE_COUNT = 3;
const FILTER_DEBOUNCE_MS = 300;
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
  const { products: allProducts } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();

  const makers = useMemo(
    () =>
      [...new Set(allProducts.map((product) => product.maker).filter(Boolean))].sort(
        (a, b) => a.localeCompare(b),
      ),
    [allProducts],
  );

  const searchKey = searchParams.toString();
  const appliedFilters = parseFilters(searchParams);

  const [draft, setDraft] = useState(() => parseFilters(searchParams));
  const [syncedKey, setSyncedKey] = useState(searchKey);

  if (syncedKey !== searchKey) {
    setSyncedKey(searchKey);
    setDraft(parseFilters(new URLSearchParams(searchKey)));
  }

  const [reloadKey, setReloadKey] = useState(0);
  const [result, setResult] = useState({
    key: null,
    products: [],
    error: "",
  });
  const [paging, setPaging] = useState({
    key: "",
    count: INITIAL_VISIBLE,
  });

  const serverFilters = useMemo(
    () => ({
      maker: appliedFilters.maker,
      minPrice: appliedFilters.min,
      maxPrice: appliedFilters.max,
    }),
    [appliedFilters.maker, appliedFilters.min, appliedFilters.max],
  );
  const debouncedFilters = useDebouncedValue(serverFilters, FILTER_DEBOUNCE_MS);

  const requestKey = `${JSON.stringify(debouncedFilters)}::${reloadKey}`;
  const loading = result.key !== requestKey;
  const error = result.key === requestKey ? result.error : "";

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    getProducts(debouncedFilters, { signal: controller.signal })
      .then((data) => {
        if (active) {
          setResult({
            key: requestKey,
            products: Array.isArray(data) ? data : [],
            error: "",
          });
        }
      })
      .catch((requestError) => {
        if (!active || controller.signal.aborted) {
          return;
        }

        setResult({
          key: requestKey,
          products: [],
          error: getApiErrorMessage(requestError, "Could not load products."),
        });
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [debouncedFilters, requestKey]);

  const filteredProducts = useMemo(
    () => filterProducts(result.products, { q: appliedFilters.q }),
    [result.products, appliedFilters.q],
  );

  const listKey = `${requestKey}|${appliedFilters.q}|${result.key}`;

  if (paging.key !== listKey) {
    setPaging({ key: listKey, count: INITIAL_VISIBLE });
  }

  const visibleItems = filteredProducts.slice(0, paging.count);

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

  const hasMore = filteredProducts.length > visibleItems.length;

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
  };

  const handleReset = () => {
    setDraft({ ...EMPTY_FILTERS });
    setSearchParams({});
  };

  const handleShowMore = () => {
    setPaging({
      key: listKey,
      count: paging.count + SHOW_MORE_COUNT,
    });
  };

  const handleRetry = () => {
    setReloadKey((key) => key + 1);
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
                <option key={maker} value={maker}>
                  {maker}
                </option>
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

        {loading ? (
          <Loader label="Loading products…" />
        ) : error ? (
          <StateMessage
            tone="error"
            title="Could not load products"
            actionLabel="Try again"
            onAction={handleRetry}
          >
            {error}
          </StateMessage>
        ) : filteredProducts.length > 0 ? (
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
          <StateMessage
            title="No products found"
            actionLabel="Reset filters"
            onAction={handleReset}
          >
            Try another search or reset the filters to see everything.
          </StateMessage>
        )}
      </div>
    </main>
  );
}
