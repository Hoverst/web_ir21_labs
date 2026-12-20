import { Link } from "react-router-dom";

export const SHOP_NOW_LABEL = "Shop Now";

export default function ProductCard({ product }) {
  const itemPath = `/items/${product.id}`;
  const image = product.images?.[0];

  return (
    <article className="product">
      <Link
        to={itemPath}
        className="product-img"
        aria-label={`View ${product.title}`}
      >
        {image && <img src={image} alt={product.title} />}
      </Link>

      <div className="product-body">
        <h3>
          <Link to={itemPath}>{product.title}</Link>
        </h3>
        <p>{product.description}</p>
        <div className="product-foot">
          <span className="price">$ {product.price}</span>
          <Link to={itemPath} className="btn-outline">
            {SHOP_NOW_LABEL}
          </Link>
        </div>
      </div>
    </article>
  );
}
