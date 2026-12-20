import {
  ADD_TO_CART,
  INCREASE_QUANTITY,
  DECREASE_QUANTITY,
  REMOVE_FROM_CART,
} from "./actionTypes";

function toTarget(target, size, color) {
  if (target && typeof target === "object") {
    return target;
  }

  return { id: target, size, color };
}

export const addToCart = (item) => ({
  type: ADD_TO_CART,
  payload: item,
});

export const increaseQuantity = (target, size, color) => ({
  type: INCREASE_QUANTITY,
  payload: toTarget(target, size, color),
});

export const decreaseQuantity = (target, size, color) => ({
  type: DECREASE_QUANTITY,
  payload: toTarget(target, size, color),
});

export const removeFromCart = (target, size, color) => ({
  type: REMOVE_FROM_CART,
  payload: toTarget(target, size, color),
});
