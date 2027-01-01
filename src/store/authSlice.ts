import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

const loadUser = (): User | null => {
  try {
    const saved = localStorage.getItem('zenobia_user');
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

const initialUser = loadUser();

const initialState: AuthState = {
  user: initialUser,
  isAuthenticated: !!initialUser,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      localStorage.setItem('zenobia_user', JSON.stringify(action.payload));
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem('zenobia_user');
    },
    connectWallet: (state) => {
      if (state.user) {
        state.user.walletConnected = true;
        state.user.walletAddress = '0x7b2f...5fa';
        localStorage.setItem('zenobia_user', JSON.stringify(state.user));
      }
    },
  },
});

export const { login, logout, connectWallet } = authSlice.actions;
export default authSlice.reducer;