import { STORAGE_KEYS } from '@constants';
import { MOCK_USERS } from '@mocks';
import type { AuthUser, User } from '@models';
import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import { loadFromStorage } from '@utils';

export interface AuthSliceState {
    users: User[];
    currentUser: AuthUser | null;
    isAuthenticated: boolean;
}

const initialState: AuthSliceState = loadFromStorage<AuthSliceState>(
    STORAGE_KEYS.AUTH,
    {
        users: MOCK_USERS,
        currentUser: null,
        isAuthenticated: false,
    },
);

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginSuccess: (state, action: PayloadAction<AuthUser>) => {
            state.currentUser = action.payload;
            state.isAuthenticated = true;
        },
        signupSuccess: (state, action: PayloadAction<User>) => {
            state.users.push(action.payload);
            state.currentUser = {
                id: action.payload.id,
                name: action.payload.name,
                email: action.payload.email,
                role: action.payload.role,
                createdAt: action.payload.createdAt,
            };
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
