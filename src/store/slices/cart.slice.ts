import { STORAGE_KEYS } from '@constants';
import type { CartState } from '@models';
import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import { isRecord, loadFromStorage } from '@utils';

import { logout } from './auth.slice';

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
    reducers: {
        addToCart: (
            state,
            action: PayloadAction<{
                restaurantId: string;
                menuItemId: string;
                quantity?: number;
            }>,
        ) => {
            const { restaurantId, menuItemId, quantity = 1 } = action.payload;

            if (state.restaurantId && state.restaurantId !== restaurantId) {
                state.restaurantId = restaurantId;
                state.items = [{ menuItemId, quantity }];
                state.appliedCouponCode = null;
                return;
            }

            state.restaurantId = restaurantId;
            const existing = state.items.find(
                (item) => item.menuItemId === menuItemId,
            );
            if (existing) {
                existing.quantity += quantity;
            } else {
                state.items.push({ menuItemId, quantity });
            }
        },
        updateCartItemQuantity: (
            state,
            action: PayloadAction<{ menuItemId: string; quantity: number }>,
        ) => {
            const { menuItemId, quantity } = action.payload;
            if (quantity <= 0) {
                state.items = state.items.filter(
                    (item) => item.menuItemId !== menuItemId,
                );
                if (state.items.length === 0) {
                    state.restaurantId = null;
                    state.appliedCouponCode = null;
                }
                return;
            }

            const existing = state.items.find(
                (item) => item.menuItemId === menuItemId,
            );
            if (existing) {
                existing.quantity = quantity;
            }
        },
        removeFromCart: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter(
                (item) => item.menuItemId !== action.payload,
            );
            if (state.items.length === 0) {
                state.restaurantId = null;
                state.appliedCouponCode = null;
            }
        },
        clearCart: (state) => {
            state.restaurantId = null;
            state.items = [];
            state.appliedCouponCode = null;
        },
        applyCoupon: (state, action: PayloadAction<string>) => {
            state.appliedCouponCode = action.payload;
        },
        removeCoupon: (state) => {
            state.appliedCouponCode = null;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(logout, (state) => {
            state.restaurantId = null;
            state.items = [];
            state.appliedCouponCode = null;
        });
    },
});

export const {
    addToCart,
    updateCartItemQuantity,
    removeFromCart,
    clearCart,
    applyCoupon,
    removeCoupon,
} = cartSlice.actions;
export const cartReducer = cartSlice.reducer;
