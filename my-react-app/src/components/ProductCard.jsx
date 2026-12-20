export default function ProductCard({ product }) {
  const image = product.images?.[0];

  return (
    <article className="product">
      <div className="product-img">
        {image && <img src={image} alt={product.title} />}
      </div>

      <div className="product-body">
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <div className="product-foot">
          <span className="price">$ {product.price}</span>
          <button type="button" className="btn-outline">
            Shop Now
          </button>
        </div>
      </div>
    </article>
  );
}
