import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "../store/actions";
import { getItemKey } from "../store/reducers";
import "./cart.css";

function getColorName(color) {
  if (color && typeof color === "object") {
    return color.name ?? "";
  }

  return color == null ? "" : String(color);
}

function getColorHex(color) {
  if (color && typeof color === "object" && color.hex) {
    return color.hex;
  }

  return "#dfe6eb";
}

export default function CartPage() {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <main className="main cart-page">
      <div className="container">
        <section className="cart-card" aria-label="Shopping cart">
          <ol className="cart-steps" aria-label="Order steps">
            <li className="cart-step active" aria-current="step">
              01. Cart
            </li>
            <li className="cart-step">02. Checkout</li>
            <li className="cart-step">03. Done</li>
          </ol>

          {cart.length === 0 ? (
            <div className="cart-empty">
              <h1>Your cart is empty</h1>
              <p>Add a pool or accessory from the catalog to see it here.</p>
            </div>
          ) : (
            <ul className="cart-list">
              {cart.map((item) => {
                const target = {
                  id: item.id,
                  size: item.size,
                  color: item.color,
                };
                const colorName = getColorName(item.color);
                const colorHex = getColorHex(item.color);
                const rowPrice = item.price * item.quantity;

                return (
                  <li key={getItemKey(item)} className="cart-item">
                    <div className="cart-item-main">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="cart-item-image"
                        />
                      ) : (
                        <div className="cart-item-image cart-item-image-empty" />
                      )}

                      <div className="cart-item-info">
                        <h2 className="cart-item-name">{item.name}</h2>
                        <div className="cart-item-meta">
                          <span className="cart-meta">
                            <span className="cart-meta-label">Size</span>
                            <span>{item.size}</span>
                          </span>
                          <span className="cart-meta">
                            <span className="cart-meta-label">Color</span>
                            <span
                              className="cart-swatch"
                              style={{ backgroundColor: colorHex }}
                              aria-hidden="true"
                            />
                            <span>{colorName}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="cart-item-controls">
                      <div className="cart-quantity">
                        <button
                          type="button"
                          className="cart-qty-btn"
                          onClick={() => dispatch(decreaseQuantity(target))}
                          disabled={item.quantity <= 1}
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          −
                        </button>
                        <span className="cart-qty-value" aria-live="polite">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className="cart-qty-btn"
                          onClick={() => dispatch(increaseQuantity(target))}
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          +
                        </button>
                      </div>

                      <span className="cart-item-price">$ {rowPrice}</span>

                      <button
                        type="button"
                        className="cart-remove"
                        onClick={() => dispatch(removeFromCart(target))}
                        aria-label={`Remove ${item.name} from cart`}
                      >
                        ×
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          <div className="cart-total">
            <span>Total</span>
            <span className="cart-total-value">$ {total}</span>
          </div>

          <div className="cart-footer">
            <Link to="/catalog" className="cart-btn cart-btn-outline">
              To shop
            </Link>
            <button type="button" className="cart-btn cart-btn-solid">
              Continue
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
