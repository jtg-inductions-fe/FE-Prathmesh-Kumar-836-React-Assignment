import type { OrderStatus } from '@slices';

export type OrdersListItem = {
    id: string;
    orderCode: string;
    primaryLabel: string;
    secondaryLabel: string;
    totalAmount: number;
    formattedDate: string;
    status: OrderStatus;
    itemsCount: number;
    itemsSummary: string;
    paymentMethod: string;
};

export type OrdersPageProps = {
    orders: OrdersListItem[];
    expandedOrderId: string | null;
    isOwner: boolean;
    onToggleOrder: (orderId: string) => void;
    onBrowseRestaurants?: () => void;
};
