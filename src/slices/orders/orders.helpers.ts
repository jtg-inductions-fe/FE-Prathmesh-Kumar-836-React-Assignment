import { ORDER_STATUS_TRANSITIONS } from './orders.constants';
import type { OrderStatus } from './orders.types';

export const canTransitionOrderStatus = (
    currentStatus: OrderStatus,
    nextStatus: OrderStatus,
): boolean =>
    currentStatus !== nextStatus &&
    ORDER_STATUS_TRANSITIONS[currentStatus].includes(nextStatus);

export const isTerminalOrderStatus = (status: OrderStatus): boolean =>
    ORDER_STATUS_TRANSITIONS[status].length === 0;
