// src/app/redux/store.js
import { configureStore } from "@reduxjs/toolkit";
import userSlice from "@/app/redux/features/user/userSlice";
import productsReducer from "@/app/redux/features/user/productsSlice";
import ordersReducer from "@/app/redux/features/admin/ordersSlice";

export const store = configureStore({
  reducer: {
    auth: userSlice,
    products: productsReducer,
    orders: ordersReducer,
  },
});

export default store;
