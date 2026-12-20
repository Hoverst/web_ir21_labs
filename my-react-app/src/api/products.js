import apiClient from "./client";

const FILTER_KEYS = [
  "q",
  "category",
  "maker",
  "minPrice",
  "maxPrice",
  "sort",
];

function toQueryParams(filters = {}) {
  const params = {};

  FILTER_KEYS.forEach((key) => {
    const value = filters[key];

    if (value === undefined || value === null) {
      return;
    }

    const text = String(value).trim();

    if (text !== "") {
      params[key] = text;
    }
  });

  return params;
}
  
export async function getProducts(filters = {}, { signal } = {}) {
  const response = await apiClient.get("/products", {
    params: toQueryParams(filters),
    signal,
  });

  return response.data;
}

export async function getProductById(id, { signal } = {}) {
  const response = await apiClient.get(`/products/${encodeURIComponent(id)}`, {
    signal,
  });

  return response.data;
}
