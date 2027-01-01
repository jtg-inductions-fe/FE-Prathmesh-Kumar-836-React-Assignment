import { createSlice } from '@reduxjs/toolkit';

import type { OrdersSliceState } from './orders.types';

const initialState: OrdersSliceState = {
    orders: [],
};

const ordersSlice = createSlice({
    name: 'orders',
    initialState,
    reducers: {},
});

export const ordersReducer = ordersSlice.reducer;
