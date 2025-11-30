import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getOrders = createAsyncThunk(
  "orders/getOrders",
  async () => {
    const response = await axios.get("/api/orders");
    return response.data;
  }
);

const initialState = {
  data: [],
  loading: false,
  error: null,
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getOrders.pending, (state) => { state.loading = true; })
      .addCase(getOrders.fulfilled, (state, action) => { state.loading = false; state.data = action.payload; })
      .addCase(getOrders.rejected, (state, action) => { state.loading = false; state.error = action.error.message; });
  },
});

export default ordersSlice.reducer;
