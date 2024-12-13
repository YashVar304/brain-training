import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: {
    currentUser: null,
    isAuthenticated: false,
    isAssessed: false,
  },
  reducers: {
    setUser: (state, action) => {
      state.currentUser = action.payload;
      state.isAuthenticated = !!action.payload;
    },
    clearUser: (state) => {
      state.currentUser = null;
      state.isAuthenticated = false;
      state.isAssessed = false;
    },
      setAssessed: (state, action) => {
         console.log('Setting assessed:', action.payload);
      state.isAssessed = action.payload;
    },
  },
});

export const { setUser, clearUser, setAssessed } = userSlice.actions;
export default userSlice.reducer; 