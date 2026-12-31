import type { OrderStatus } from '@slices';

type OwnerActionButtonConfig = {
    label: string;
    nextStatus: OrderStatus;
    variant: 'contained' | 'outlined';
    color: 'primary' | 'success' | 'error';
};

type OwnerStageConfig = {
    buttons: OwnerActionButtonConfig[];
    disabledHint?: {
        buttonLabel: string;
        caption: string;
    };
};

export const ORDER_OWNER_ACTIONS_TEXT = {
    COMPLETED_NOTE: 'Order delivered — no further actions.',
    REJECTED_NOTE: 'Order rejected — no further actions.',
} as const;

const MARK_OUT_FOR_DELIVERY_LABEL = 'Mark Out for Delivery';

export const OWNER_STAGE_ACTIONS: Record<
    Exclude<OrderStatus, 'Delivered' | 'Rejected'>,
    OwnerStageConfig
> = {
    Pending: {
        buttons: [
            {
                label: 'Accept Order',
                nextStatus: 'Accepted',
                variant: 'contained',
                color: 'success',
            },
            {
                label: 'Reject Order',
                nextStatus: 'Rejected',
                variant: 'outlined',
                color: 'error',
            },
        ],
        disabledHint: {
            buttonLabel: MARK_OUT_FOR_DELIVERY_LABEL,
            caption: 'Available after accepting',
        },
    },
    Accepted: {
        buttons: [
            {
                label: 'Start Preparing',
                nextStatus: 'Preparing',
                variant: 'contained',
                color: 'primary',
            },
        ],
        disabledHint: {
            buttonLabel: MARK_OUT_FOR_DELIVERY_LABEL,
            caption: 'Available while preparing',
        },
    },
    Preparing: {
        buttons: [
            {
                label: MARK_OUT_FOR_DELIVERY_LABEL,
                nextStatus: 'Out for Delivery',
                variant: 'contained',
                color: 'primary',
            },
        ],
    },
    'Out for Delivery': {
        buttons: [
            {
                label: 'Mark Delivered',
                nextStatus: 'Delivered',
                variant: 'contained',
                color: 'success',
            },
        ],
    },
};
