import type { OrderItem, OrderStatus } from '@slices';

export type OrderDetailItem = OrderItem & {
    formattedLineTotal: string;
};

export type OrdersListItem = {
    id: string;
    orderCode: string;
    restaurantId: string;
    restaurantName: string;
    restaurantPath: string;
    primaryLabel: string;
    formattedTotal: string;
    formattedSubtotal: string;
    formattedBookingFee: string;
    formattedDiscount: string;
    bookingFee: number;
    discountAmount: number;
    couponCode: string | null;
    formattedDate: string;
    formattedShortDate: string;
    status: OrderStatus;
    itemsCount: number;
    itemsSummary: string;
    items: OrderDetailItem[];
    paymentMethod: string;
};

export type OrdersPageProps = {
    orders: OrdersListItem[];
    expandedOrderId: string | null;
    isOwner: boolean;
    isLoading?: boolean;
    updatingOrderId?: string | null;
    onToggleOrder: (orderId: string) => void;
    onUpdateOrderStatus?: (orderId: string, status: OrderStatus) => void;
    onBrowseRestaurants?: () => void;
};
