import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/api";

export const get_seller_request = createAsyncThunk(
  "seller/get_seller_request",
  async (
    { perPage = "", page = "", searchValue = "" } = {},
    { rejectWithValue },
  ) => {
    try {
      const response = await api.get(
        `/request-seller-get?page=${page}&searchValue=${encodeURIComponent(
          searchValue,
        )}&perPage=${perPage}`,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.errorMessage ||
          error.response?.data?.message ||
          "Something went wrong",
      );
    }
  },
);

export const get_seller = createAsyncThunk(
  "seller/get_seller",
  async (sellerId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/get-seller/${sellerId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.errorMessage ||
          error.response?.data?.message ||
          "Something went wrong",
      );
    }
  },
);

export const get_all_sellers = createAsyncThunk(
  "seller/get_all_sellers",
  async (
    { perPage = "", page = "", searchValue = "" } = {},
    { rejectWithValue },
  ) => {
    try {
      const response = await api.get(
        `/get-seller?page=${page}&searchValue=${encodeURIComponent(
          searchValue,
        )}&perPage=${perPage}`,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.errorMessage ||
          error.response?.data?.message ||
          "Something went wrong",
      );
    }
  },
);

export const seller_status_update = createAsyncThunk(
  "seller/seller_status_update",
  async (info, { rejectWithValue }) => {
    try {
      const response = await api.post("/seller-status-update", info);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.errorMessage ||
          error.response?.data?.message ||
          "Something went wrong",
      );
    }
  },
);

const sellerReducer = createSlice({
  name: "seller",
  initialState: {
    successMessage: "",
    errorMessage: "",
    loading: false,
    sellers: [],
    seller: "",
    totalSeller: 0,
  },
  reducers: {
    clearMessage(state) {
      state.errorMessage = "";
      state.successMessage = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(get_seller_request.fulfilled, (state, action) => {
        state.sellers = action.payload.sellers || [];
        state.totalSeller = action.payload.totalSeller || 0;
      })
      .addCase(get_seller_request.rejected, (state, action) => {
        state.errorMessage = action.payload;
      })
      .addCase(get_seller.fulfilled, (state, action) => {
        state.seller = action.payload.seller || "";
      })
      .addCase(get_seller.rejected, (state, action) => {
        state.errorMessage = action.payload;
      })
      .addCase(get_all_sellers.fulfilled, (state, action) => {
        state.sellers = action.payload.sellers || [];
        state.totalSeller = action.payload.totalSeller || 0;
      })
      .addCase(get_all_sellers.rejected, (state, action) => {
        state.errorMessage = action.payload;
      })
      .addCase(seller_status_update.pending, (state) => {
        state.loading = true;
        state.successMessage = "";
        state.errorMessage = "";
      })
      .addCase(seller_status_update.fulfilled, (state, action) => {
        state.loading = false;
        state.seller = action.payload.seller || state.seller;
        state.successMessage = action.payload.message;
      })
      .addCase(seller_status_update.rejected, (state, action) => {
        state.loading = false;
        state.errorMessage = action.payload;
      });
  },
});

export const { clearMessage } = sellerReducer.actions;
export default sellerReducer.reducer;
