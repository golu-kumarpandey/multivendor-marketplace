import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/api";

export const addCategory = createAsyncThunk(
  "category/addCategory",
  async ({ name, image }, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("image", image);
      console.log(formData);

      const response = await api.post("/category_add", formData);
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

export const getCategory = createAsyncThunk(
  "category/getCategory",
  async ({ perPage = "", page = "", searchValue = "" } = {}, { rejectWithValue }) => {
    try {
      const response = await api.get(
        `/category_get?page=${page}&searchValue=${encodeURIComponent(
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

const categoryReducer = createSlice({
  name: "category",
  initialState: {
    successMessage: "",
    errorMessage: "",
    loading: false,
    categories: [],
    totalCategory: 0,
  },
  reducers: {
    clearMessage(state) {
      state.errorMessage = "";
      state.successMessage = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addCategory.pending, (state) => {
        state.loading = true;
        state.successMessage = "";
        state.errorMessage = "";
      })
      .addCase(addCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.successMessage = action.payload.message;
        if (action.payload.data) {
          state.categories.unshift(action.payload.data);
          state.totalCategory += 1;
        }
      })
      .addCase(addCategory.rejected, (state, action) => {
        state.loading = false;
        state.errorMessage = action.payload;
      })
      .addCase(getCategory.fulfilled, (state, action) => {
        state.categories = action.payload.categories || [];
        state.totalCategory = action.payload.totalCategory || 0;
      })
      .addCase(getCategory.rejected, (state, action) => {
        state.errorMessage = action.payload;
      });
  },
});

export const { clearMessage } = categoryReducer.actions;
export default categoryReducer.reducer;
