import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import apiClient from "@/api/client";

/* ---------- TYPES ---------- */
export type MutualFundRow = {
  _id: string;
  date: string;
  document: string;
  particular: string;
  debit: number;
  credit: number;
  balance: number;
};

interface MutualFundState {
  rows: MutualFundRow[];
  loading: boolean;
  error: string | null;
}

/* ---------- INITIAL STATE ---------- */
const initialState: MutualFundState = {
  rows: [],
  loading: false,
  error: null,
};

/* ---------- GET ALL API ---------- */
export const fetchMutualFunds = createAsyncThunk<
  MutualFundRow[],
  void,
  { rejectValue: string }
>("mutualFund/fetchAll", async (_, { rejectWithValue }) => {
  try {
    const res = await apiClient.get("/mutual-funds");
    return res.data.data; // 👈 backend should return array
  } catch (err) {
    return rejectWithValue("Failed to fetch mutual fund data");
  }
});

/* ---------- SLICE ---------- */
const mutualFundSlice = createSlice({
  name: "mutualFund",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMutualFunds.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMutualFunds.fulfilled, (state, action) => {
        state.loading = false;
        state.rows = action.payload;
      })
      .addCase(fetchMutualFunds.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Error";
      });
  },
});

export default mutualFundSlice.reducer;
