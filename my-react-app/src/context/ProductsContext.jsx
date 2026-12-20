import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { PRODUCTS } from "../data";

const ProductsContext = createContext(null);

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState(PRODUCTS);

  const addProducts = useCallback((items) => {
    setProducts((current) => {
      const existingIds = new Set(current.map((product) => product.id));
      const uniqueItems = [];

      items.forEach((item) => {
        if (!existingIds.has(item.id)) {
          existingIds.add(item.id);
          uniqueItems.push(item);
        }
      });

      return uniqueItems.length > 0 ? [...current, ...uniqueItems] : current;
    });
  }, []);

  const getProductById = useCallback(
    (id) => products.find((product) => product.id === String(id)),
    [products],
  );

  const value = useMemo(
    () => ({ products, addProducts, getProductById }),
    [products, addProducts, getProductById],
  );

  return (
    <ProductsContext.Provider value={value}>
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductsContext);

  if (!context) {
    throw new Error("useProducts must be used inside a ProductsProvider");
  }

  return context;
}
