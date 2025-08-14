import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
export const fetchUser = createAsyncThunk("fetchUser", async () => {
  const response = await axios.get("http://localhost:9000/api/v1/user/me", {
    withCredentials: true,
  });

  return response.data.data;
});
export const authSlice = createSlice({
  name: "auth",
  initialState: {
    isLoading: false,
    user: null,
    isAuth: false,
    isError: false,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.isAuth = false;
      state.isError = false;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchUser.fulfilled, (state, action) => {
      state.isLoading = false;
      state.user = action.payload;
      state.isAuth = true;
    });
    builder.addCase(fetchUser.pending, (state) => {
      state.isLoading = true;
      state.isAuth = false;
    });
    builder.addCase(fetchUser.rejected, (state, action) => {
      state.isLoading = false;
      state.user = null;
      state.isError = true;
      state.isAuth = false;
    });
  },
});
export const { logout } = authSlice.actions;
export default authSlice.reducer;
