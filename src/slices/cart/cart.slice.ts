import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { AddToCartPayload, CartState } from './cart.types';
import { createOrder } from '../orders';
import {
    deleteMenuItem,
    deleteRestaurant,
    updateMenuItem,
    updateMenuItemStock,
} from '../restaurants';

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

const removeItemById = (state: CartState, menuItemId: string) => {
    state.items = state.items.filter((item) => item.menuItemId !== menuItemId);

    if (state.items.length === 0) {
        resetCartState(state);
    }
};

const syncCartItemWithStock = (
    state: CartState,
    menuItemId: string,
    stock: number,
) => {
    if (stock <= 0) {
        removeItemById(state, menuItemId);
        return;
    }

    const existingItem = state.items.find(
        (item) => item.menuItemId === menuItemId,
    );

    if (existingItem && existingItem.quantity > stock) {
        existingItem.quantity = stock;
    }
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<AddToCartPayload>) => {
            const { restaurantId, menuItemId, maxStock } = action.payload;
            const normalizedMaxStock = Number.isFinite(maxStock)
                ? Math.max(0, Math.trunc(maxStock))
                : 0;

            if (!restaurantId || !menuItemId || normalizedMaxStock <= 0) {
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
                if (existingItem.quantity > normalizedMaxStock) {
                    existingItem.quantity = normalizedMaxStock;
                    return;
                }

                if (existingItem.quantity < normalizedMaxStock) {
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
            removeItemById(state, action.payload);
        },
        clearCart: (state) => {
            resetCartState(state);
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(deleteRestaurant, (state, action) => {
                if (state.restaurantId === action.payload) {
                    resetCartState(state);
                }
            })
            .addCase(deleteMenuItem, (state, action) => {
                removeItemById(state, action.payload);
            })
            .addCase(updateMenuItem, (state, action) => {
                syncCartItemWithStock(
                    state,
                    action.payload.id,
                    action.payload.stock,
                );
            })
            .addCase(updateMenuItemStock, (state, action) => {
                syncCartItemWithStock(
                    state,
                    action.payload.id,
                    action.payload.stock,
                );
            })
            .addCase(createOrder, (state) => {
                resetCartState(state);
            });
    },
});

export const { addToCart, decrementCartItem, removeFromCart, clearCart } =
    cartSlice.actions;
export const cartReducer = cartSlice.reducer;
