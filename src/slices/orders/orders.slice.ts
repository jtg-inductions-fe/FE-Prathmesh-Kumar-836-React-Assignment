import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { Order, OrdersSliceState } from './orders.types';

const initialState: OrdersSliceState = {
    orders: [],
};

const ordersSlice = createSlice({
    name: 'orders',
    initialState,
    reducers: {
        createOrder: (state, action: PayloadAction<Order>) => {
            state.orders.unshift(action.payload);
        },
    },
});

export const { createOrder } = ordersSlice.actions;
export const ordersReducer = ordersSlice.reducer;
