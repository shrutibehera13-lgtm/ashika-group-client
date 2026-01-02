import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

/* ================= TYPES ================= */

export interface RevenueItem {
  source: string;
  amount: number;
  date: string;
  description: string;
}

export interface RevenueMetadata {
  totalRevenue: number;
  commissions: number;
  brokerageFees: number;
  otherSources: number;
}

interface RevenueState {
  loading: boolean;
  error: string | null;
  metadata: RevenueMetadata | null;
  data: RevenueItem[];
}

/* ================= INITIAL STATE ================= */

const initialState: RevenueState = {
  loading: false,
  error: null,
  metadata: null,
  data: [],
};

/* ================= THUNK ================= */

export const fetchRevenue = createAsyncThunk(
  "revenue/fetchRevenue",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch("/api/revenue"); // ✅ backend ready
      if (!res.ok) throw new Error("Failed to fetch revenue");
      return await res.json();
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

/* ================= SLICE ================= */

const revenueSlice = createSlice({
  name: "revenue",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRevenue.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRevenue.fulfilled, (state, action) => {
        state.loading = false;
        state.metadata = action.payload.metadata;
        state.data = action.payload.data;
      })
      .addCase(fetchRevenue.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default revenueSlice.reducer;
