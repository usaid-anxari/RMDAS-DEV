import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  profile: null,
  isProfileComplete: false,
  accountType: null, // 'user' or 'company'
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    setProfile: (state, action) => {
      state.profile = action.payload.profile;
      state.accountType = action.payload.type;
      state.isProfileComplete = true;
    },
    clearAuth: (state) => {
      state.user = null;
      state.profile = null;
      state.isProfileComplete = false;
      state.accountType = null;
    },
  },
});

export const { setUser, setProfile, clearAuth } = authSlice.actions;
export default authSlice.reducer;