import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  pagination: {
    page: 1,
    limit: 10,
    totalProducts: 0,
    totalPages: 0,
  },
  status: "idle",
  loading: false,
  error: null,
};

const adminProductsSlice = createSlice({
  name: "adminProducts",
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.products = action.payload;
      state.status = "succeeded";
      state.loading = false;
      state.error = null;
    },
    setPagination: (state, action) => {
      state.pagination = action.payload;
    },
    setStatus: (state, action) => {
      state.status = action.payload;
      state.loading = action.payload === "loading";
    },
    setAdminError: (state, action) => {
      state.status = "failed";
      state.loading = false;
      state.error = action.payload;
    },
    clearAdminError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setProducts,
  setPagination,
  setStatus,
  setAdminError,
  clearAdminError,
} = adminProductsSlice.actions;
export default adminProductsSlice.reducer;
