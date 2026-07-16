import {
  createSlice,
  createAsyncThunk,
  isRejectedWithValue,
} from "@reduxjs/toolkit";

const initialState = {
  loading: false,
  data: null,
  error: null,
};
import api from "../../../services/api";

export const loginService = createAsyncThunk(
  "loginService",
  async (user, { RejectedWithValue }) => {
    try {
      const result = await api.post(`QuanLyNguoiDung/DangNhap`, user);
      const data = result.data.content;
      if (data.maLoaiNguoiDung === "KhachHang") {
        // neu la Khachhang thi chan ko cho vao admin
        const error = {
          response: {
            data: {
              content: "Không có quyền truy cập!",
            },
          },
        };
        console.log("error:", error)
      return rejectedWithValue(error);
      }
      return result.data.content;
    } catch (error) {
      return rejectedWithValue(error);
    }
  },
);

const authSlice = createSlice({
  name: "authSlice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(loginService.pending, (state) => {
      state.loading = true;
      state.data = null;
      state.error = null;
    });
    builder.addCase(loginService.fulfilled, (state, action) => {
      state.loading = false;
      state.data = action.payload;
      state.error = null;
    });
    builder.addCase(loginService.rejected, (state, action) => {
      state.loading = false;
      state.data = null;
      state.error = action.payload;
    });
  },
});

export default authSlice.reducer;
