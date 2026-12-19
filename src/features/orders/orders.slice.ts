import { createSlice } from '@reduxjs/toolkit';

import { STORAGE_KEYS } from '@constants';
import { isFiniteNumber, isRecord, loadFromStorage } from '@utils';

import type {
    Order,
    OrderItem,
    OrdersSliceState,
    OrderStatus,
} from './orders.types';

const VALID_ORDER_STATUSES = new Set<string>([
    'Pending',
    'Accepted',
    'Preparing',
    'Out for Delivery',
    'Delivered',
    'Rejected',
] satisfies OrderStatus[]);

const isValidOrderStatus = (value: unknown): value is OrderStatus =>
    typeof value === 'string' && VALID_ORDER_STATUSES.has(value);

const isValidOrderItem = (value: unknown): value is OrderItem =>
    isRecord(value) &&
    typeof value.menuItemId === 'string' &&
    typeof value.name === 'string' &&
    isFiniteNumber(value.price) &&
    isFiniteNumber(value.quantity) &&
    typeof value.isVeg === 'boolean';

const isValidOrderList = (value: unknown): value is Order[] =>
    Array.isArray(value) &&
    value.every(
        (order) =>
            isRecord(order) &&
            typeof order.id === 'string' &&
            typeof order.customerId === 'string' &&
            typeof order.customerName === 'string' &&
            typeof order.restaurantId === 'string' &&
            typeof order.restaurantName === 'string' &&
            Array.isArray(order.items) &&
            order.items.every(isValidOrderItem) &&
            (order.couponCode === null ||
                typeof order.couponCode === 'string') &&
            isFiniteNumber(order.discountAmount) &&
            isFiniteNumber(order.subtotal) &&
            isFiniteNumber(order.bookingFee) &&
            isFiniteNumber(order.totalAmount) &&
            isValidOrderStatus(order.status) &&
            typeof order.paymentMethod === 'string' &&
            typeof order.createdAt === 'string' &&
            typeof order.updatedAt === 'string',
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
