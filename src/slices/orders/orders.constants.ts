import type { OrderStatus } from './orders.types';

export type OrderStatusTone =
    | 'warning'
    | 'info'
    | 'primary'
    | 'secondary'
    | 'success'
    | 'error';

export const ORDER_TIMELINE_STAGES: readonly Exclude<
    OrderStatus,
    'Rejected'
>[] = ['Pending', 'Accepted', 'Preparing', 'Out for Delivery', 'Delivered'];

export const ORDER_STATUS_CHIP_COLOR: Record<OrderStatus, OrderStatusTone> = {
    Pending: 'warning',
    Accepted: 'secondary',
    Preparing: 'info',
    'Out for Delivery': 'primary',
    Delivered: 'success',
    Rejected: 'error',
};

export const ORDER_STATUS_TRANSITIONS: Record<
    OrderStatus,
    readonly OrderStatus[]
> = {
    Pending: ['Accepted', 'Rejected'],
    Accepted: ['Preparing'],
    Preparing: ['Out for Delivery'],
    'Out for Delivery': ['Delivered'],
    Delivered: [],
    Rejected: [],
};
