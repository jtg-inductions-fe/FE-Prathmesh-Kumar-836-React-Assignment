import { STORAGE_KEYS } from '@constants';
import { MOCK_USERS } from '@mocks';
import type { AuthUser, User } from '@models';
import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import { isRecord, loadFromStorage } from '@utils';

export interface AuthSliceState {
    users: User[];
    currentUser: AuthUser | null;
    isAuthenticated: boolean;
}

const isValidUserRole = (role: unknown): boolean =>
    role === 'customer' || role === 'owner';

const isValidAuthUser = (value: unknown): value is AuthUser =>
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    typeof value.email === 'string' &&
    isValidUserRole(value.role) &&
    typeof value.createdAt === 'string';

const isValidUser = (value: unknown): value is User =>
    isValidAuthUser(value) &&
    'password' in value &&
    typeof value.password === 'string';

const isValidAuthState = (value: unknown): value is AuthSliceState =>
    isRecord(value) &&
    Array.isArray(value.users) &&
    value.users.every(isValidUser) &&
    typeof value.isAuthenticated === 'boolean' &&
    (value.currentUser === null
        ? !value.isAuthenticated
        : isValidAuthUser(value.currentUser));

const initialState: AuthSliceState = loadFromStorage<AuthSliceState>(
    STORAGE_KEYS.AUTH,
    {
        users: MOCK_USERS,
        currentUser: null,
        isAuthenticated: false,
    },
    isValidAuthState,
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
