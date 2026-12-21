import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  createArcApi,
  deleteArcApi,
  fetchArcsApi,
  updateArcApi,
} from "../api/visionBoardApi";
import { normalizeApiError } from "../../../shared/api/apiClient";
import { clearAuthSession } from "../../auth/state/authSlice";

const CACHE_TTL_MS = 2 * 60 * 1000;
const FETCH_LIMIT = 50;

export const fetchAllVisionArcs = createAsyncThunk(
  "visionBoard/fetchAllArcs",
  async (_arg, { rejectWithValue }) => {
    try {
      const firstPage = await fetchArcsApi({ page: 1, limit: FETCH_LIMIT });
      let allItems = [...firstPage.items];
      const totalPages = firstPage.pagination?.totalPages || 1;

      if (totalPages > 1) {
        const restPages = await Promise.all(
          Array.from({ length: totalPages - 1 }, (_, idx) =>
            fetchArcsApi({ page: idx + 2, limit: FETCH_LIMIT }),
          ),
        );
        restPages.forEach((res) => {
          allItems = allItems.concat(res.items || []);
        });
      }

      return {
        items: allItems,
        fetchedAt: Date.now(),
      };
    } catch (err) {
      return rejectWithValue(normalizeApiError(err));
    }
  },
  {
    condition: (arg, { getState }) => {
      if (arg?.force) return true;
      const { hasLoaded, fetchedAt } = getState().visionBoard;
      if (!hasLoaded || !fetchedAt) return true;
      return Date.now() - fetchedAt >= CACHE_TTL_MS;
    },
  },
);

export const createVisionArc = createAsyncThunk(
  "visionBoard/createArc",
  async (payload, { rejectWithValue }) => {
    try {
      return await createArcApi(payload);
    } catch (err) {
      return rejectWithValue(normalizeApiError(err));
    }
  },
);

export const updateVisionArc = createAsyncThunk(
  "visionBoard/updateArc",
  async ({ id, payload }, { rejectWithValue }) => {
    try {
      return await updateArcApi(id, payload);
    } catch (err) {
      return rejectWithValue(normalizeApiError(err));
    }
  },
);

export const deleteVisionArc = createAsyncThunk(
  "visionBoard/deleteArc",
  async (id, { rejectWithValue }) => {
    try {
      return await deleteArcApi(id);
    } catch (err) {
      return rejectWithValue(normalizeApiError(err));
    }
  },
);

const initialState = {
  allItems: [],
  hasLoaded: false,
  fetchedAt: null,
  isLoading: false,
  isSaving: false,
  error: null,
};

const visionBoardSlice = createSlice({
  name: "visionBoard",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllVisionArcs.pending, (state) => {
        if (!state.hasLoaded) {
          state.isLoading = true;
        }
        state.error = null;
      })
      .addCase(fetchAllVisionArcs.fulfilled, (state, action) => {
        state.allItems = action.payload.items;
        state.fetchedAt = action.payload.fetchedAt;
        state.hasLoaded = true;
        state.isLoading = false;
      })
      .addCase(fetchAllVisionArcs.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.message || "Failed to load Vision Board.";
      })
      .addCase(createVisionArc.pending, (state) => {
        state.isSaving = true;
        state.error = null;
      })
      .addCase(createVisionArc.fulfilled, (state, action) => {
        state.isSaving = false;
        state.allItems = [action.payload, ...state.allItems];
        state.fetchedAt = Date.now();
      })
      .addCase(createVisionArc.rejected, (state, action) => {
        state.isSaving = false;
        state.error = action.payload?.message || "Failed to create arc.";
      })
      .addCase(updateVisionArc.pending, (state) => {
        state.isSaving = true;
        state.error = null;
      })
      .addCase(updateVisionArc.fulfilled, (state, action) => {
        state.isSaving = false;
        const updated = action.payload;
        state.allItems = state.allItems.map((item) =>
          item.id === updated.id ? updated : item,
        );
        state.fetchedAt = Date.now();
      })
      .addCase(updateVisionArc.rejected, (state, action) => {
        state.isSaving = false;
        state.error = action.payload?.message || "Failed to update arc.";
      })
      .addCase(deleteVisionArc.fulfilled, (state, action) => {
        const deletedId = action.payload;
        state.allItems = state.allItems.filter((item) => item.id !== deletedId);
        state.fetchedAt = Date.now();
      })
      .addCase(clearAuthSession, () => initialState);
  },
});

export default visionBoardSlice.reducer;
