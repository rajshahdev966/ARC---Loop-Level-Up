import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  createNoteApi,
  deleteNoteApi,
  fetchNotesApi,
  updateNoteApi,
} from "../api/stickyWallApi";
import { normalizeApiError } from "../../../shared/api/apiClient";
import { clearAuthSession } from "../../auth/state/authSlice";

const CACHE_TTL_MS = 2 * 60 * 1000;
const FETCH_LIMIT = 50;

export const fetchAllStickyNotes = createAsyncThunk(
  "stickyWall/fetchAllNotes",
  async (_arg, { rejectWithValue }) => {
    try {
      const firstPage = await fetchNotesApi({ page: 1, limit: FETCH_LIMIT });
      let allItems = [...firstPage.items];
      const totalPages = firstPage.pagination?.totalPages || 1;

      if (totalPages > 1) {
        const restPages = await Promise.all(
          Array.from({ length: totalPages - 1 }, (_, idx) =>
            fetchNotesApi({ page: idx + 2, limit: FETCH_LIMIT }),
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
      const { hasLoaded, fetchedAt } = getState().stickyWall;
      if (!hasLoaded || !fetchedAt) return true;
      return Date.now() - fetchedAt >= CACHE_TTL_MS;
    },
  },
);

export const createStickyNote = createAsyncThunk(
  "stickyWall/createNote",
  async (payload, { rejectWithValue }) => {
    try {
      return await createNoteApi(payload);
    } catch (err) {
      return rejectWithValue(normalizeApiError(err));
    }
  },
);

export const updateStickyNote = createAsyncThunk(
  "stickyWall/updateNote",
  async ({ id, payload }, { rejectWithValue }) => {
    try {
      return await updateNoteApi(id, payload);
    } catch (err) {
      return rejectWithValue(normalizeApiError(err));
    }
  },
);

export const deleteStickyNote = createAsyncThunk(
  "stickyWall/deleteNote",
  async (id, { rejectWithValue }) => {
    try {
      return await deleteNoteApi(id);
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

const stickyWallSlice = createSlice({
  name: "stickyWall",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllStickyNotes.pending, (state) => {
        if (!state.hasLoaded) {
          state.isLoading = true;
        }
        state.error = null;
      })
      .addCase(fetchAllStickyNotes.fulfilled, (state, action) => {
        state.allItems = action.payload.items;
        state.fetchedAt = action.payload.fetchedAt;
        state.hasLoaded = true;
        state.isLoading = false;
      })
      .addCase(fetchAllStickyNotes.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.message || "Failed to load sticky notes.";
      })
      .addCase(createStickyNote.pending, (state) => {
        state.isSaving = true;
        state.error = null;
      })
      .addCase(createStickyNote.fulfilled, (state, action) => {
        state.isSaving = false;
        state.allItems = [action.payload, ...state.allItems];
        state.fetchedAt = Date.now();
      })
      .addCase(createStickyNote.rejected, (state, action) => {
        state.isSaving = false;
        state.error = action.payload?.message || "Failed to create sticky note.";
      })
      .addCase(updateStickyNote.pending, (state) => {
        state.isSaving = true;
        state.error = null;
      })
      .addCase(updateStickyNote.fulfilled, (state, action) => {
        state.isSaving = false;
        const updated = action.payload;
        state.allItems = state.allItems.map((item) =>
          item.id === updated.id ? updated : item,
        );
        state.fetchedAt = Date.now();
      })
      .addCase(updateStickyNote.rejected, (state, action) => {
        state.isSaving = false;
        state.error = action.payload?.message || "Failed to update sticky note.";
      })
      .addCase(deleteStickyNote.fulfilled, (state, action) => {
        const deletedId = action.payload;
        state.allItems = state.allItems.filter((item) => item.id !== deletedId);
        state.fetchedAt = Date.now();
      })
      .addCase(clearAuthSession, () => initialState);
  },
});

export default stickyWallSlice.reducer;
