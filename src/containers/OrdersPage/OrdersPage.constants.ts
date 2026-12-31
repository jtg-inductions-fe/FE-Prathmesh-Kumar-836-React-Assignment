import type { OrderStatus } from '@slices';

export const ORDERS_CONTAINER_MESSAGES = {
    CUSTOMER_PREFIX: (name: string) => `Customer: ${name}`,
    STATUS_UPDATED: (orderCode: string, status: OrderStatus) =>
        `Order #${orderCode} updated to ${status}.`,
} as const;
