// "use client";
// import React, { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";

// const Page = () => {
//   const dispatch = useDispatch();
//   const { data, loading, category, categorFilter } = useSelector(
//     (state) => state.menu
//   );

//   useEffect(() => {
//     dispatch(getApiProducts());
//   }, [dispatch]);

//   return (
   
//   );
// };

// export default Page;


// src/app/redux/features/user/productsSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Async thunk ilə API-dən məhsulların alınması
export const getApiProducts = createAsyncThunk(
  "products/getApiProducts",
  async () => {
    const response = await axios.get("/api/products"); // öz endpointinizi qoyun
    return response.data;
  }
);

const initialState = {
  data: [],
  loading: false,
  error: null,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    // lazımsa əlavə reducer-lar
  },
  extraReducers: (builder) => {
    builder
      .addCase(getApiProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getApiProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(getApiProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default productsSlice.reducer;
