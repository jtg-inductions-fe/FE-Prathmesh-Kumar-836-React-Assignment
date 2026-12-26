import { useMemo, useState } from 'react';

import { useNavigate } from 'react-router';

import { type OrdersListItem, OrdersPage } from '@components';
import { ROUTES } from '@constants';
import { useAppDispatch, useAppSelector } from '@hooks';
import {
    canTransitionOrderStatus,
    type OrderStatus,
    showNotification,
    updateOrderStatus,
} from '@slices';

const ORDER_DATE_FORMATTER = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
});

const ORDER_SHORT_DATE_FORMATTER = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
});

const CURRENCY_NUMBER_FORMATTER = new Intl.NumberFormat('en-IN');

const formatCurrency = (amount: number): string =>
    `₹${CURRENCY_NUMBER_FORMATTER.format(amount)}`;

const formatOrderDate = (
    isoString: string,
    formatter: Intl.DateTimeFormat,
): string => {
    const parsed = new Date(isoString);

    if (Number.isNaN(parsed.getTime())) {
        return isoString;
    }

    return formatter.format(parsed);
};

/**
 * Smart container for the unified Orders Portal filtering orders for the active customer or restaurant owner.
 */
export const OrdersPageContainer = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const currentUser = useAppSelector((state) => state.auth.currentUser);
    const restaurants = useAppSelector(
        (state) => state.restaurants.restaurants,
    );
    const orders = useAppSelector((state) => state.orders.orders);

    const isOwner = currentUser?.role === 'owner';

    const ownedRestaurantIds = useMemo(() => {
        if (!currentUser || !isOwner) {
            return new Set<string>();
        }

        return new Set(
            restaurants
                .filter((restaurant) => restaurant.ownerId === currentUser.id)
                .map((restaurant) => restaurant.id),
        );
    }, [currentUser, isOwner, restaurants]);

    const visibleOrders = useMemo(() => {
        if (!currentUser) {
            return [];
        }

        const filtered = isOwner
            ? orders.filter((order) =>
                  ownedRestaurantIds.has(order.restaurantId),
              )
            : orders.filter((order) => order.customerId === currentUser.id);

        return [...filtered].sort(
            (a, b) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime(),
        );
    }, [currentUser, isOwner, orders, ownedRestaurantIds]);

    const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

    const orderListItems = useMemo<OrdersListItem[]>(
        () =>
            visibleOrders.map((order) => {
                const itemsCount = order.items.reduce(
                    (sum, item) => sum + item.quantity,
                    0,
                );
                const itemsSummary = order.items
                    .map((item) => `${item.quantity}x ${item.name}`)
                    .join(', ');

                return {
                    id: order.id,
                    orderCode: `ORD-${order.id.slice(0, 4).toUpperCase()}`,
                    restaurantId: order.restaurantId,
                    restaurantName: order.restaurantName,
                    restaurantPath: ROUTES.RESTAURANT_DETAILS(
                        order.restaurantId,
                    ),
                    primaryLabel: isOwner
                        ? `Customer: ${order.customerName}`
                        : order.restaurantName,
                    formattedTotal: formatCurrency(order.totalAmount),
                    formattedSubtotal: formatCurrency(order.subtotal),
                    formattedBookingFee: formatCurrency(order.bookingFee),
                    formattedDiscount: formatCurrency(order.discountAmount),
                    bookingFee: order.bookingFee,
                    discountAmount: order.discountAmount,
                    couponCode: order.couponCode,
                    formattedDate: formatOrderDate(
                        order.createdAt,
                        ORDER_DATE_FORMATTER,
                    ),
                    formattedShortDate: formatOrderDate(
                        order.createdAt,
                        ORDER_SHORT_DATE_FORMATTER,
                    ),
                    status: order.status,
                    itemsCount,
                    itemsSummary,
                    items: order.items.map((item) => ({
                        ...item,
                        formattedLineTotal: formatCurrency(
                            Number((item.price * item.quantity).toFixed(2)),
                        ),
                    })),
                    paymentMethod: order.paymentMethod,
                };
            }),
        [isOwner, visibleOrders],
    );

    const handleToggleOrder = (orderId: string) => {
        setExpandedOrderId((current) => (current === orderId ? null : orderId));
    };

    const handleUpdateOrderStatus = (
        orderId: string,
        nextStatus: OrderStatus,
    ) => {
        if (!isOwner) {
            return;
        }

        const targetOrder = visibleOrders.find((order) => order.id === orderId);

        if (!targetOrder) {
            return;
        }

        if (!canTransitionOrderStatus(targetOrder.status, nextStatus)) {
            return;
        }

        dispatch(updateOrderStatus({ orderId, status: nextStatus }));
        dispatch(
            showNotification({
                message: `Order #ORD-${orderId.slice(0, 4).toUpperCase()} updated to ${nextStatus}.`,
                severity: nextStatus === 'Rejected' ? 'warning' : 'success',
            }),
        );
    };

    const handleBrowseRestaurants = () => {
        void navigate(ROUTES.RESTAURANTS);
    };

    return (
        <OrdersPage
            orders={orderListItems}
            expandedOrderId={expandedOrderId}
            isOwner={isOwner}
            onToggleOrder={handleToggleOrder}
            onUpdateOrderStatus={isOwner ? handleUpdateOrderStatus : undefined}
            onBrowseRestaurants={!isOwner ? handleBrowseRestaurants : undefined}
        />
    );
};
