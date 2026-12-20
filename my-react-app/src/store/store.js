import { combineReducers, createStore } from "redux";
import { cartReducer } from "./reducers";

const rootReducer = combineReducers({
  cart: cartReducer,
});

export const store = createStore(rootReducer);

export default store;
