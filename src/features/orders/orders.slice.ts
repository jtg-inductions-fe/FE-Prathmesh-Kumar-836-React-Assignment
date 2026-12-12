import { STORAGE_KEYS } from '@constants';
import { createSlice } from '@reduxjs/toolkit';
import { isRecord, loadFromStorage } from '@utils';

import type { Order, OrdersSliceState } from './orders.types';

const isValidOrderList = (value: unknown): value is Order[] =>
    Array.isArray(value) &&
    value.every(
        (order) =>
            isRecord(order) &&
            typeof order.id === 'string' &&
            typeof order.customerId === 'string' &&
            typeof order.restaurantId === 'string' &&
            Array.isArray(order.items) &&
            typeof order.totalAmount === 'number' &&
            Number.isFinite(order.totalAmount) &&
            typeof order.status === 'string',
    );

const initialState: OrdersSliceState = {
    orders: loadFromStorage<Order[]>(STORAGE_KEYS.ORDERS, [], isValidOrderList),
};

const ordersSlice = createSlice({
    name: 'orders',
    initialState,
    reducers: {},
});

export const ordersReducer = ordersSlice.reducer;
