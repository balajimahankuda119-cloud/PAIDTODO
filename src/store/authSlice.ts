import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authenticate } from '../services/localAuth';

interface AuthState {
  unlocked: boolean;
  loading: boolean;
}

const initialState: AuthState = {
  unlocked: false,
  loading: false,
};

export const unlockApp = createAsyncThunk(
  'auth/unlock',
  async (_, thunkAPI) => {
    const ok = await authenticate();
    if (!ok) {
      return thunkAPI.rejectWithValue('Authentication failed');
    }
    return true;
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    lockApp(state) {
      state.unlocked = false;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(unlockApp.pending, state => {
        state.loading = true;
      })
      .addCase(unlockApp.fulfilled, state => {
        state.loading = false;
        state.unlocked = true;
      })
      .addCase(unlockApp.rejected, state => {
        state.loading = false;
        state.unlocked = false;
      });
  },
});

export const { lockApp } = authSlice.actions;
export default authSlice.reducer;
