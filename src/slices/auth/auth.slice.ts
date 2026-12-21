import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

import type { AuthSliceState, AuthUser } from './auth.types';

const initialState: AuthSliceState = {
    users: [],
    currentUser: null,
    isAuthenticated: false,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginSuccess: (state, action: PayloadAction<AuthUser>) => {
            state.currentUser = action.payload;
            state.isAuthenticated = true;
        },
        signupSuccess: (state, action: PayloadAction<AuthUser>) => {
            state.users.push(action.payload);
            state.currentUser = action.payload;
            state.isAuthenticated = true;
        },
        logout: (state) => {
            state.currentUser = null;
            state.isAuthenticated = false;
        },
    },
});

export const { loginSuccess, signupSuccess, logout } = authSlice.actions;
export const authReducer = authSlice.reducer;
