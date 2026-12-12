import { STORAGE_KEYS } from '@constants';
import { MOCK_ORDERS } from '@mocks';
import type { Order, OrderStatus } from '@models';
import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import { isRecord, loadFromStorage } from '@utils';

export interface OrdersSliceState {
    orders: Order[];
}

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
    orders: loadFromStorage<Order[]>(
        STORAGE_KEYS.ORDERS,
        MOCK_ORDERS,
        isValidOrderList,
    ),
};

const ordersSlice = createSlice({
    name: 'orders',
    initialState,
    reducers: {
        placeOrder: (state, action: PayloadAction<Order>) => {
            state.orders.unshift(action.payload);
        },
        updateOrderStatus: (
            state,
            action: PayloadAction<{
                orderId: string;
                status: OrderStatus;
                updatedAt: string;
            }>,
        ) => {
            const target = state.orders.find(
                (o) => o.id === action.payload.orderId,
            );
            if (target) {
                target.status = action.payload.status;
                target.updatedAt = action.payload.updatedAt;
            }
        },
    },
});

export const { placeOrder, updateOrderStatus } = ordersSlice.actions;
export const ordersReducer = ordersSlice.reducer;
