import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import authReducer from './authSlice';
import dashboardReducer from './dashboardSlice';
import currencyReducer from './currencySlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
    dashboard: dashboardReducer,
    currency: currencyReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;