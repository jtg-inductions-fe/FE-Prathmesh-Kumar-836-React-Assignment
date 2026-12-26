import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { canTransitionOrderStatus } from './orders.helpers';
import type {
    Order,
    OrdersSliceState,
    UpdateOrderStatusPayload,
} from './orders.types';

const initialState: OrdersSliceState = {
    orders: [],
};

const ordersSlice = createSlice({
    name: 'orders',
    initialState,
    reducers: {
        createOrder: (state, action: PayloadAction<Order>) => {
            if (state.orders.some((order) => order.id === action.payload.id)) {
                return;
            }

            state.orders.unshift(action.payload);
        },
        updateOrderStatus: (
            state,
            action: PayloadAction<UpdateOrderStatusPayload>,
        ) => {
            const { orderId, status } = action.payload;
            const target = state.orders.find((order) => order.id === orderId);

            if (!target || !canTransitionOrderStatus(target.status, status)) {
                return;
            }

            target.status = status;
            target.updatedAt = new Date().toISOString();
        },
    },
});

export const { createOrder, updateOrderStatus } = ordersSlice.actions;
export const ordersReducer = ordersSlice.reducer;
