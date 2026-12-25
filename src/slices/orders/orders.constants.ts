import type { ChipProps } from '@mui/material';

import type { OrderStatus } from './orders.types';

export const ORDER_TIMELINE_STAGES: readonly Exclude<
    OrderStatus,
    'Rejected'
>[] = ['Pending', 'Accepted', 'Preparing', 'Out for Delivery', 'Delivered'];

export const ORDER_STATUS_CHIP_COLOR: Record<OrderStatus, ChipProps['color']> =
    {
        Pending: 'warning',
        Accepted: 'info',
        Preparing: 'primary',
        'Out for Delivery': 'secondary',
        Delivered: 'success',
        Rejected: 'error',
    };
