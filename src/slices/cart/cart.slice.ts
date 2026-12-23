import { createSlice } from '@reduxjs/toolkit';

import type { CartState } from './cart.types';
import { logout } from '../auth';

const initialState: CartState = {
    restaurantId: null,
    items: [],
    appliedCouponCode: null,
};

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
