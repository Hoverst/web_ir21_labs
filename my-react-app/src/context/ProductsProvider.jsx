import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getProducts } from "../api/products";
import getApiErrorMessage from "../utils/getApiErrorMessage";
import { ProductsContext } from "./productsContext";

export function ProductsProvider({ children }) {
  const [reloadKey, setReloadKey] = useState(0);
  const [result, setResult] = useState({
    key: null,
    products: [],
    error: "",
  });

  const loading = result.key !== reloadKey;
  const error = result.key === reloadKey ? result.error : "";

  const reload = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    getProducts({}, { signal: controller.signal })
      .then((data) => {
        if (active) {
          setResult({
            key: reloadKey,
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
          key: reloadKey,
          products: [],
          error: getApiErrorMessage(requestError, "Could not load products."),
        });
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [reloadKey]);

  const value = useMemo(
    () => ({ products: result.products, loading, error, reload }),
    [result.products, loading, error, reload],
  );

  return (
    <ProductsContext.Provider value={value}>
      {children}
    </ProductsContext.Provider>
  );
}
