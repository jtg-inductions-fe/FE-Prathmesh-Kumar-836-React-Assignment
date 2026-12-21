import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { AddToCartPayload, CartState } from './cart.types';
import { logout } from '../auth';

const initialState: CartState = {
    restaurantId: null,
    items: [],
    appliedCouponCode: null,
};

const resetCartState = (state: CartState) => {
    state.restaurantId = null;
    state.items = [];
    state.appliedCouponCode = null;
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<AddToCartPayload>) => {
            const { restaurantId, menuItemId, maxStock } = action.payload;

            if (maxStock <= 0) {
                return;
            }

            if (state.restaurantId !== restaurantId) {
                state.restaurantId = restaurantId;
                state.items = [{ menuItemId, quantity: 1 }];
                state.appliedCouponCode = null;
                return;
            }

            const existingItem = state.items.find(
                (item) => item.menuItemId === menuItemId,
            );

            if (existingItem) {
                if (existingItem.quantity < maxStock) {
                    existingItem.quantity += 1;
                }
                return;
            }

            state.items.push({ menuItemId, quantity: 1 });
        },
        decrementCartItem: (state, action: PayloadAction<string>) => {
            const existingIndex = state.items.findIndex(
                (item) => item.menuItemId === action.payload,
            );

            if (existingIndex === -1) {
                return;
            }

            const existingItem = state.items[existingIndex];

            if (existingItem.quantity > 1) {
                existingItem.quantity -= 1;
                return;
            }

            state.items.splice(existingIndex, 1);

            if (state.items.length === 0) {
                resetCartState(state);
            }
        },
        removeFromCart: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter(
                (item) => item.menuItemId !== action.payload,
            );

            if (state.items.length === 0) {
                resetCartState(state);
            }
        },
        clearCart: (state) => {
            resetCartState(state);
        },
    },
    extraReducers: (builder) => {
        builder.addCase(logout, (state) => {
            resetCartState(state);
        });
    },
});

export const { addToCart, decrementCartItem, removeFromCart, clearCart } =
    cartSlice.actions;
export const cartReducer = cartSlice.reducer;
