import {
  ADD_TO_CART,
  INCREASE_QUANTITY,
  DECREASE_QUANTITY,
  REMOVE_FROM_CART,
} from "./actionTypes";

const initialState = [];

function colorKey(color) {
  if (color && typeof color === "object") {
    return `${color.name ?? ""}:${color.hex ?? ""}`;
  }

  return color == null ? "" : String(color);
}

export function getItemKey(item) {
  return `${String(item.id)}::${String(item.size ?? "")}::${colorKey(item.color)}`;
}

function normalizeQuantity(value) {
  const quantity = Number(value);

  return Number.isInteger(quantity) && quantity >= 1 ? quantity : 1;
}

function normalizeItem(item) {
  const price = Number(item.price);

  return {
    id: item.id,
    name: typeof item.name === "string" ? item.name : "",
    price: Number.isFinite(price) ? price : 0,
    image: typeof item.image === "string" ? item.image : "",
    size: item.size ?? "",
    color: item.color ?? null,
    quantity: normalizeQuantity(item.quantity),
  };
}

export function cartReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_TO_CART: {
      const payload = action.payload;

      if (
        !payload ||
        typeof payload !== "object" ||
        payload.id === undefined ||
        payload.id === null ||
        payload.id === ""
      ) {
        return state;
      }

      const item = normalizeItem(payload);
      const key = getItemKey(item);
      const existingIndex = state.findIndex(
        (cartItem) => getItemKey(cartItem) === key,
      );

      if (existingIndex !== -1) {
        return state.map((cartItem, index) =>
          index === existingIndex
            ? { ...cartItem, quantity: cartItem.quantity + item.quantity }
            : cartItem,
        );
      }

      return [...state, item];
    }

    case INCREASE_QUANTITY: {
      if (!action.payload) {
        return state;
      }

      const key = getItemKey(action.payload);
4
      return state.map((cartItem) =>
        getItemKey(cartItem) === key
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem,
      );
    }

    case DECREASE_QUANTITY: {
      if (!action.payload) {
        return state;
      }

      const key = getItemKey(action.payload);

      return state.map((cartItem) =>
        getItemKey(cartItem) === key
          ? { ...cartItem, quantity: Math.max(1, cartItem.quantity - 1) }
          : cartItem,
      );
    }

    case REMOVE_FROM_CART: {
      if (!action.payload) {
        return state;
      }

      const key = getItemKey(action.payload);

      return state.filter((cartItem) => getItemKey(cartItem) !== key);
    }

    default:
      return state;
  }
}
