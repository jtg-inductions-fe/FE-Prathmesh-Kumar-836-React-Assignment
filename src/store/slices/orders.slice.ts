import { STORAGE_KEYS } from '@constants';
import { MOCK_ORDERS } from '@mocks';
import type { Order, OrderStatus } from '@models';
import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import { loadFromStorage } from '@utils';

export interface OrdersSliceState {
    orders: Order[];
}

const initialState: OrdersSliceState = {
    orders: loadFromStorage<Order[]>(STORAGE_KEYS.ORDERS, MOCK_ORDERS),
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
