import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useProducts } from "../context/ProductsContext";
import { SHOP_NOW_LABEL } from "../components/ProductCard";
import "./item-page.css";

export default function ItemPage() {
  const { id } = useParams();
  const { getProductById } = useProducts();
  const product = getProductById(id);
  const [selectedSize, setSelectedSize] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);

  if (!product) {
    return (
      <main className="main page-block item-page">
        <div className="container">
          <Link to="/catalog" className="back-link">← Back to catalog</Link>
          <h1>Product not found</h1>
        </div>
      </main>
    );
  }

  const image = product.images?.[0];
  const sizes = product.sizes ?? [];
  const colors = product.colors ?? [];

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
                      onClick={() => setSelectedSize(index)}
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
                      onClick={() => setSelectedColor(index)}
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
              <button type="button" className="item-add btn-outline">Add to cart</button>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
