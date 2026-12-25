import api from "../../api/api";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import setToken from "../../utilities/setToken";
import returnRole from "../../utilities/returnRole";

export const adminLogin = createAsyncThunk(
  "auth/admin_login",
  async (details, { rejectWithValue }) => {
    console.log(details, "admin login details");
    try {
      const { data } = await api.post("/login-admin", details);
      console.log(data, "admin login data");
      return data;
    } catch (err) {
      return rejectWithValue(
        err?.response?.data?.errorMessage ||
          err?.response?.data?.message ||
          "login failed",
      );
    }
  },
);

export const sellerLogin = createAsyncThunk(
  "auth/login_seller",
  async (details, { rejectWithValue }) => {
    try {
      const normalizedDetails = {
        ...details,
        email:
          typeof details.email === "string"
            ? details.email.trim().toLowerCase()
            : details.email,
      };
      const response = await api.post("/login-seller", normalizedDetails);
      setToken(response.data.token);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err?.response?.data?.errorMessage ||
          err?.response?.data?.message ||
          "login failed",
      );
    }
  },
);

export const sellerRegister = createAsyncThunk(
  "auth/sellerReigsister",
  async (details, { rejectWithValue }) => {
    try {
      console.log("seller details", details);
      const response = await api.post("/create-seller", details);
      return response.data?.message;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.errorMessage ||
          err.response?.data?.message ||
          "Seller registration failed",
      );
    }
  },
);

export const adminRegister = createAsyncThunk(
  "auth/adminRegister",
  async (details, { rejectWithValue }) => {
    try {
      const response = await api.post("/create-admin", details);
      return response.data?.message;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.errorMessage ||
          err.response?.data?.message ||
          "Registration failed",
      );
    }
  },
);

export const getUserInfo = createAsyncThunk(
  "auth/getUser",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/get-user");
      console.log("res data is working");
      console.log(response.data?.responseData);
      return response.data?.responseData;
    } catch (err) {
      return rejectWithValue({
        status: err.response?.status,
        message:
          err.response?.data?.errorMessage ||
          err.response?.data?.errMessage ||
          "Unable to load user information",
      });
    }
  },
);

export const profile_image_upload = createAsyncThunk(
  "auth/profile_image_upload",
  async (image, { rejectWithValue }) => {
    try {
      const { data } = await api.post("/profile-image-upload", image);
      return data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.errorMessage ||
          err.response?.data?.message ||
          "Profile image upload failed",
      );
    }
  },
);

export const profile_info_add = createAsyncThunk(
  "auth/profile_info_add",
  async (info, { rejectWithValue }) => {
    try {
      const { data } = await api.post("/profile-info-add", info);
      return data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.errorMessage ||
          err.response?.data?.message ||
          "Profile info update failed",
      );
    }
  },
);

const authRducer = createSlice({
  name: "auth",
  initialState: {
    successMessage: "",
    errorMessage: "",
    loading: Boolean(localStorage.getItem("accessToken")),
    userInfo: null,
    role: returnRole(localStorage.getItem("accessToken")),
    token: localStorage.getItem("accessToken"),
  },
  reducers: {
    clearMessage(state) {
      state.errorMessage = "";
      state.successMessage = "";
    },
    clearSession(state) {
      localStorage.removeItem("accessToken");
      state.token = null;
      state.role = "";
      state.userInfo = null;
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(adminLogin.pending, (state) => {
        state.loading = true;
        state.errorMessage = "";
        state.successMessage = "";
      })
      .addCase(adminLogin.fulfilled, (state, action) => {
        state.successMessage = action.payload.message;
        state.loading = true;
        setToken(action.payload.token);
        state.role = returnRole(action.payload.token);
        state.token = action.payload.token;
        state.userInfo = null;
      })
      .addCase(adminLogin.rejected, (state, action) => {
        state.errorMessage = action.payload;
        state.loading = false;
      })

      // seller register

      .addCase(sellerRegister.pending, (state) => {
        state.loading = true;
        state.errorMessage = "";
        state.successMessage = "";
      })
      .addCase(sellerRegister.fulfilled, (state, action) => {
        state.loading = false;
        state.successMessage = action.payload;
      })
      .addCase(sellerRegister.rejected, (state, action) => {
        state.loading = false;
        state.errorMessage = action.payload;
      })

      // admin register
      .addCase(adminRegister.pending, (state) => {
        state.loading = true;
        state.errorMessage = "";
        state.successMessage = "";
      })
      .addCase(adminRegister.fulfilled, (state, action) => {
        state.loading = false;
        state.successMessage = action.payload;
      })
      .addCase(adminRegister.rejected, (state, action) => {
        state.loading = false;
        state.errorMessage = action.payload;
      })

      //seller login
      .addCase(sellerLogin.pending, (state) => {
        state.loading = true;
        state.errorMessage = "";
        state.successMessage = "";
      })
      .addCase(sellerLogin.fulfilled, (state, action) => {
        state.successMessage = action.payload.message;
        state.loading = true;
        state.role = returnRole(action.payload.token);
        state.token = localStorage.getItem("accessToken");
        state.userInfo = null;
      })
      .addCase(sellerLogin.rejected, (state, action) => {
        state.errorMessage = action.payload;
        state.loading = false;
      })

      // seller info

      .addCase(getUserInfo.pending, (state) => {
        if (!state.userInfo) {
          state.loading = true;
        }
        state.errorMessage = "";
      })
      .addCase(getUserInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.userInfo = action.payload;
      })
      .addCase(getUserInfo.rejected, (state, action) => {
        state.loading = false;
        state.userInfo = null;
        if (action.payload?.status === 401 || action.payload?.status === 403) {
          localStorage.removeItem("accessToken");
          state.token = null;
          state.role = "";
          state.errorMessage = "";
        } else {
          state.errorMessage =
            action.payload?.message || action.payload || "";
        }
      })

      // profile image upload (do not toggle global auth loading — Protected returns null while loading)
      .addCase(profile_image_upload.pending, (state) => {
        state.errorMessage = "";
        state.successMessage = "";
      })
      .addCase(profile_image_upload.fulfilled, (state, action) => {
        state.userInfo = action.payload.userInfo;
        state.successMessage = action.payload.message;
      })
      .addCase(profile_image_upload.rejected, (state, action) => {
        state.errorMessage = action.payload;
      })

      // profile info add (do not toggle global auth loading — Protected returns null while loading)
      .addCase(profile_info_add.pending, (state) => {
        state.errorMessage = "";
        state.successMessage = "";
      })
      .addCase(profile_info_add.fulfilled, (state, action) => {
        state.userInfo = action.payload.userInfo;
        state.successMessage = action.payload.message;
      })
      .addCase(profile_info_add.rejected, (state, action) => {
        state.errorMessage = action.payload;
      });
  },
});

export const { clearMessage, clearSession } = authRducer.actions;

export default authRducer.reducer;
