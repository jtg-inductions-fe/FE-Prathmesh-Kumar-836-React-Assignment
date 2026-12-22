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
        loginSuccess: (state, { payload }: PayloadAction<AuthUser>) => {
            state.currentUser = payload;
            state.isAuthenticated = true;
        },
        signupSuccess: (state, { payload }: PayloadAction<AuthUser>) => {
            state.users.push(payload);
            state.currentUser = payload;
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
