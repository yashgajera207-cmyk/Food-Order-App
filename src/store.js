import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./redux/cartSlice";
import orderReducer from "./redux/orderSlice";

export default configureStore({
  reducer: {
    cart: cartReducer,
    orders: orderReducer,
  },
});
