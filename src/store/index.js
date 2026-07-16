import { configureStore } from "@reduxjs/toolkit";
import listMovieReducer from "./../pages/HomeTemplate/ListMovie/slice";
import detailMovieReducer from "./../pages/HomeTemplate/DetailMovie/slice";
import authReducer from "./../pages/AdminTemplate/Auth/slice";

export const store = configureStore({
  reducer: {
    // child reducers
    listMovieReducer,
    detailMovieReducer,
    authReducer,
  },
});
