import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

import { STORAGE_KEYS } from '@constants';
import { isRecord, loadFromStorage, saveToStorage } from '@utils';

import type { AuthSliceState, AuthUser } from './auth.types';

const isValidUserRole = (role: unknown): boolean =>
    role === 'customer' || role === 'owner';

const isValidAuthUser = (value: unknown): value is AuthUser =>
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    typeof value.email === 'string' &&
    isValidUserRole(value.role) &&
    typeof value.createdAt === 'string';

const toAuthUser = (user: AuthUser): AuthUser => ({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
});

const hasPasswordField = (value: unknown): boolean =>
    isRecord(value) && 'password' in value;

const isValidAuthState = (value: unknown): value is AuthSliceState =>
    isRecord(value) &&
    Array.isArray(value.users) &&
    value.users.every(isValidAuthUser) &&
    typeof value.isAuthenticated === 'boolean' &&
    (value.currentUser === null
        ? !value.isAuthenticated
        : isValidAuthUser(value.currentUser));

const EMPTY_AUTH_STATE: AuthSliceState = {
    users: [],
    currentUser: null,
    isAuthenticated: false,
};

const loadInitialAuthState = (): AuthSliceState => {
    const loaded = loadFromStorage<AuthSliceState>(
        STORAGE_KEYS.AUTH,
        EMPTY_AUTH_STATE,
        isValidAuthState,
    );
    const hadPersistedPassword =
        hasPasswordField(loaded.currentUser) ||
        loaded.users.some(hasPasswordField);
    const sanitized: AuthSliceState = {
        users: loaded.users.map(toAuthUser),
        currentUser: loaded.currentUser ? toAuthUser(loaded.currentUser) : null,
        isAuthenticated: loaded.isAuthenticated,
    };

    if (hadPersistedPassword) {
        saveToStorage(STORAGE_KEYS.AUTH, sanitized);
    }

    return sanitized;
};

const initialState: AuthSliceState = loadInitialAuthState();

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginSuccess: (state, action: PayloadAction<AuthUser>) => {
            state.currentUser = toAuthUser(action.payload);
            state.isAuthenticated = true;
        },
        signupSuccess: (state, action: PayloadAction<AuthUser>) => {
            const safeUser = toAuthUser(action.payload);

            state.users.push(safeUser);
            state.currentUser = safeUser;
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
