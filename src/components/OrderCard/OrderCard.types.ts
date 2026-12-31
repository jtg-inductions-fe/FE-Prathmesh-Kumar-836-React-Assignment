import type { OrderStatus } from '@slices';

import type { OrdersListItem } from '../OrdersPage/OrdersPage.types';

export type OrderCardProps = {
    order: OrdersListItem;
    expanded: boolean;
    isOwner: boolean;
    isUpdating?: boolean;
    onToggle: (orderId: string) => void;
    onUpdateOrderStatus?: (orderId: string, status: OrderStatus) => void;
};
