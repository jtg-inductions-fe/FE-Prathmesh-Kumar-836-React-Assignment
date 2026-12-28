import type { OrderStatus } from '@slices';

export type OrderOwnerActionsProps = {
    orderId: string;
    status: OrderStatus;
    isUpdating?: boolean;
    onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
};
