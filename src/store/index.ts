import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import revenueReducer from "./slices/revenueSlice";
import mutualFundReducer from "./slices/mutualFund.slice";
import brokingReducer from "./slices/broking.slice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    revenue: revenueReducer,
    mutualFund: mutualFundReducer,
    broking: brokingReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
