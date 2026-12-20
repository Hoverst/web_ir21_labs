function buildSearchText(product) {
  const colorNames = (product.colors ?? [])
    .map((color) => color.name)
    .filter(Boolean);

  return [product.title, product.description, ...colorNames].join(" ").toLowerCase();
}

export default function filterProducts(products, filters) {
  const { q = "", min = "", max = "", maker = "" } = filters;

  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const minPrice = min === "" ? null : Number(min);
  const maxPrice = max === "" ? null : Number(max);

  return products.filter((product) => {
    if (maker && product.maker !== maker) {
      return false;
    }

    if (Number.isFinite(minPrice) && product.price < minPrice) {
      return false;
    }

    if (Number.isFinite(maxPrice) && product.price > maxPrice) {
      return false;
    }

    if (words.length > 0) {
      const searchText = buildSearchText(product);
      if (!words.every((word) => searchText.includes(word))) {
        return false;
      }
    }

    return true;
  });
}
