import { createSlice } from '@reduxjs/toolkit';

import { STORAGE_KEYS } from '@constants';
import { isRecord, loadFromStorage } from '@utils';

import type { CartState } from './cart.types';
import { logout } from '../auth';

const isValidCartState = (value: unknown): value is CartState =>
    isRecord(value) &&
    (value.restaurantId === null || typeof value.restaurantId === 'string') &&
    Array.isArray(value.items) &&
    value.items.every(
        (item) =>
            isRecord(item) &&
            typeof item.menuItemId === 'string' &&
            typeof item.quantity === 'number' &&
            Number.isFinite(item.quantity) &&
            item.quantity > 0,
    ) &&
    (value.appliedCouponCode === null ||
        typeof value.appliedCouponCode === 'string');

const initialState: CartState = loadFromStorage<CartState>(
    STORAGE_KEYS.CART,
    {
        restaurantId: null,
        items: [],
        appliedCouponCode: null,
    },
    isValidCartState,
);

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(logout, (state) => {
            state.restaurantId = null;
            state.items = [];
            state.appliedCouponCode = null;
        });
    },
});

export const cartReducer = cartSlice.reducer;
