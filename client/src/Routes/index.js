import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slices/userSlice';
import trainingReducer from './slices/trainingSlice';

export const store = configureStore({
  reducer: {
    user: userReducer,
    training: trainingReducer,
  },
});