import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import apiClient from "@/api/client";

export const fetchBrokingData = createAsyncThunk(
  "broker-commissions/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiClient.get("/broker-commissions");
      return res.data.data;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch broking data"
      );
    }
  }
);

interface BrokingRow {
  _id: string;
  date: string;
  document: string;
  particular: string;
  debit: number;
  credit: number;
  balance: number;
}

interface BrokingState {
  rows: BrokingRow[];
  loading: boolean;
}

const initialState: BrokingState = {
  rows: [],
  loading: false,
};

const brokingSlice = createSlice({
  name: "broker-commissions",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBrokingData.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBrokingData.fulfilled, (state, action) => {
        state.loading = false;
        state.rows = action.payload;
      })
      .addCase(fetchBrokingData.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default brokingSlice.reducer;
