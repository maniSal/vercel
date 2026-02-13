import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface User {
  id: string | null;
  email: string | null;
  name: string | null;
  isAuthenticated: boolean;
}

const initialState: User = {
  id: null,
  email: null,
  name: null,
  isAuthenticated: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<Omit<User, 'isAuthenticated'>>) => {
      return {
        ...action.payload,
        isAuthenticated: true,
      };
    },
    clearUser: () => initialState,
    logout: () => initialState,
  },
});

export const { setUser, clearUser, logout } = userSlice.actions;
export default userSlice.reducer;
