import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // defaults to localStorage
import userReducer from './slices/userSlice';
import trainingReducer from './slices/trainingSlice';

const userPersistConfig = {
  key: 'user',
  storage,
  whitelist: ['isAssessed', 'isAuthenticated', 'currentUser'] // only these will be persisted
};

const trainingPersistConfig = {
  key: 'training',
  storage,
  whitelist: ['data'] // only training data will be persisted
};

const persistedUserReducer = persistReducer(userPersistConfig, userReducer);
const persistedTrainingReducer = persistReducer(trainingPersistConfig, trainingReducer);

export const store = configureStore({
  reducer: {
    user: persistedUserReducer,
    training: persistedTrainingReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

export const persistor = persistStore(store);