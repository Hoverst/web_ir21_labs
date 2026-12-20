import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/actions";
import { getProductById } from "../api/products";
import getApiErrorMessage from "../utils/getApiErrorMessage";
import { SHOP_NOW_LABEL } from "../components/ProductCard";
import Loader from "../components/Loader";
import StateMessage from "../components/StateMessage";
import "./item-page.css";

export default function ItemPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [reloadKey, setReloadKey] = useState(0);
  const [result, setResult] = useState({
    key: null,
    product: null,
    error: "",
    notFound: false,
  });
  const [selection, setSelection] = useState({
    itemId: id,
    size: 0,
    color: 0,
  });

  const requestKey = `${id}::${reloadKey}`;
  const loading = result.key !== requestKey;

  if (selection.itemId !== id) {
    setSelection({ itemId: id, size: 0, color: 0 });
  }

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    getProductById(id, { signal: controller.signal })
      .then((data) => {
        if (active) {
          setResult({
            key: requestKey,
            product: data,
            error: "",
            notFound: false,
          });
        }
      })
      .catch((requestError) => {
        if (!active || controller.signal.aborted) {
          return;
        }

        if (requestError.response?.status === 404) {
          setResult({
            key: requestKey,
            product: null,
            error: "",
            notFound: true,
          });
          return;
        }

        setResult({
          key: requestKey,
          product: null,
          error: getApiErrorMessage(
            requestError,
            "Could not load this product.",
          ),
          notFound: false,
        });
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [id, requestKey]);

  const handleRetry = () => {
    setReloadKey((key) => key + 1);
  };

  if (loading) {
    return (
      <main className="main item-page">
        <div className="container">
          <Link to="/catalog" className="back-link">← Back to catalog</Link>
          <Loader label="Loading product…" />
        </div>
      </main>
    );
  }

  if (result.error) {
    return (
      <main className="main item-page">
        <div className="container">
          <Link to="/catalog" className="back-link">← Back to catalog</Link>
          <StateMessage
            tone="error"
            title="Could not load this product"
            actionLabel="Try again"
            onAction={handleRetry}
          >
            {result.error}
          </StateMessage>
        </div>
      </main>
    );
  }

  if (result.notFound || !result.product) {
    return (
      <main className="main page-block item-page">
        <div className="container">
          <Link to="/catalog" className="back-link">← Back to catalog</Link>
          <h1>Product not found</h1>
        </div>
      </main>
    );
  }

  const product = result.product;
  const image = product.images?.[0];
  const sizes = product.sizes ?? [];
  const colors = product.colors ?? [];
  const selectedSize = selection.size;
  const selectedColor = selection.color;

  const handleSize = (index) => {
    setSelection((current) => ({ ...current, itemId: id, size: index }));
  };

  const handleColor = (index) => {
    setSelection((current) => ({ ...current, itemId: id, color: index }));
  };

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: product.id,
        name: product.title,
        price: product.price,
        image: image ?? "",
        size: sizes[selectedSize] ?? "",
        color: colors[selectedColor] ?? null,
      }),
    );
  };

  return (
    <main className="main item-page">
      <div className="container">
        <Link to="/catalog" className="back-link">← Back to catalog</Link>

        <article className="item-card">
          <div className="item-image-wrap">
            {image && <img src={image} alt={product.title} />}
          </div>

          <div className="item-info">
            {product.popular && <span className="popular-badge">Popular</span>}
            <h1>{product.title}</h1>
            <p className="item-maker">by {product.maker}</p>
            <p className="item-description">{product.description}</p>
            <p className="item-details">{product.details}</p>

            {sizes.length > 0 && (
              <section className="item-options" aria-label="Size">
                <div className="item-option-label">Size</div>
                <div className="size-options">
                  {sizes.map((size, index) => (
                    <button
                      key={size}
                      type="button"
                      className={`size-chip${selectedSize === index ? " selected" : ""}`}
                      onClick={() => handleSize(index)}
                      aria-pressed={selectedSize === index}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </section>
            )}

            {colors.length > 0 && (
              <section className="item-options" aria-label="Color">
                <div className="item-option-label">
                  Color: <span>{colors[selectedColor]?.name}</span>
                </div>
                <div className="color-options">
                  {colors.map((color, index) => (
                    <button
                      key={`${color.name}-${color.hex}`}
                      type="button"
                      className={`color-swatch${selectedColor === index ? " selected" : ""}`}
                      style={{ "--swatch-color": color.hex }}
                      onClick={() => handleColor(index)}
                      aria-label={color.name}
                      title={color.name}
                      aria-pressed={selectedColor === index}
                    />
                  ))}
                </div>
              </section>
            )}

            <div className="item-actions">
              <span className="item-price">$ {product.price}</span>
              <button type="button" className="btn-solid">{SHOP_NOW_LABEL}</button>
              <button
                type="button"
                className="item-add btn-outline"
                onClick={handleAddToCart}
              >
                Add to cart
              </button>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
