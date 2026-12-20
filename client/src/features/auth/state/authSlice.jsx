import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    id: null,
    handle: null,
    email: null,
    archetype: null,
    accessToken: null,
    isAuthenticated: false,
    isAuthChecking: true,
  },
  reducers: {
    setSession: (state, action) => {
      const { user, accessToken } = action.payload || {};
      state.id = user?.id || null;
      state.handle = user?.handle || null;
      state.email = user?.email || null;
      state.archetype = user?.archetype || null;
      state.accessToken = accessToken || state.accessToken || null;
      state.isAuthenticated = Boolean(user?.handle && user?.archetype);
      state.isAuthChecking = false;
    },
    setAuthChecking: (state, action) => {
      state.isAuthChecking = Boolean(action.payload);
    },
    clearAuthSession: (state) => {
      state.id = null;
      state.handle = null;
      state.email = null;
      state.archetype = null;
      state.accessToken = null;
      state.isAuthenticated = false;
      state.isAuthChecking = false;
    },
  },
});

export const { setSession, setAuthChecking, clearAuthSession } = authSlice.actions;
export default authSlice.reducer;
