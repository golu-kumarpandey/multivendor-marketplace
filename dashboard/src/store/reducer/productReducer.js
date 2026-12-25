import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/api";

export const add_product = createAsyncThunk(
  "product/add_product",
  async (product, { rejectWithValue }) => {
    try {
      const response = await api.post("/create-product", product);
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

export const get_products = createAsyncThunk(
  "product/get_products",
  async (
    { perPage = "", page = "", searchValue = "" } = {},
    { rejectWithValue },
  ) => {
    try {
      const response = await api.get(
        `/products-get?page=${page}&searchValue=${encodeURIComponent(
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

export const get_product = createAsyncThunk(
  "product/get_product",
  async (productId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/product-get/${productId}`);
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

export const update_product = createAsyncThunk(
  "product/update_product",
  async (product, { rejectWithValue }) => {
    try {
      const response = await api.post("/product-update", product);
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

export const product_image_update = createAsyncThunk(
  "product/product_image_update",
  async ({ oldImage, newImage, productId }, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append("oldImage", oldImage);
      formData.append("newImage", newImage);
      formData.append("productId", productId);
      const response = await api.post("/product-image-update", formData);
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

const productReducer = createSlice({
  name: "product",
  initialState: {
    successMessage: "",
    errorMessage: "",
    loading: false,
    products: [],
    product: "",
    totalProduct: 0,
  },
  reducers: {
    clearMessage(state) {
      state.errorMessage = "";
      state.successMessage = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(add_product.pending, (state) => {
        state.loading = true;
        state.successMessage = "";
        state.errorMessage = "";
      })
      .addCase(add_product.fulfilled, (state, action) => {
        state.loading = false;
        state.successMessage = action.payload.message;
        if (action.payload.data) {
          state.products.unshift(action.payload.data);
          state.totalProduct += 1;
        }
      })
      .addCase(add_product.rejected, (state, action) => {
        state.loading = false;
        state.errorMessage = action.payload;
      })
      .addCase(get_products.fulfilled, (state, action) => {
        state.products = action.payload.products || [];
        state.totalProduct = action.payload.totalProduct || 0;
      })
      .addCase(get_products.rejected, (state, action) => {
        state.errorMessage = action.payload;
      })
      .addCase(get_product.fulfilled, (state, action) => {
        state.product = action.payload.product || "";
      })
      .addCase(get_product.rejected, (state, action) => {
        state.errorMessage = action.payload;
      })
      .addCase(update_product.pending, (state) => {
        state.loading = true;
        state.successMessage = "";
        state.errorMessage = "";
      })
      .addCase(update_product.fulfilled, (state, action) => {
        state.loading = false;
        state.product = action.payload.product || state.product;
        state.successMessage = action.payload.message;
      })
      .addCase(update_product.rejected, (state, action) => {
        state.loading = false;
        state.errorMessage = action.payload;
      })
      .addCase(product_image_update.fulfilled, (state, action) => {
        state.product = action.payload.product || state.product;
        state.successMessage = action.payload.message;
      })
      .addCase(product_image_update.rejected, (state, action) => {
        state.errorMessage = action.payload;
      });
  },
});

export const { clearMessage } = productReducer.actions;
export default productReducer.reducer;
