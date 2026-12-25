import { useMemo, useState } from 'react';

import { useNavigate } from 'react-router';

import { type OrdersListItem, OrdersPage } from '@components';
import { ROUTES } from '@constants';
import { useAppSelector } from '@hooks';

const ORDER_DATE_FORMATTER = new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
});

const formatOrderDate = (isoString: string): string => {
    const parsed = new Date(isoString);

    if (Number.isNaN(parsed.getTime())) {
        return isoString;
    }

    return ORDER_DATE_FORMATTER.format(parsed);
};

/**
 * Smart container for the unified Orders Portal filtering orders for the active customer or restaurant owner.
 */
export const OrdersPageContainer = () => {
    const navigate = useNavigate();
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
                    .map((item) => `${item.name} × ${item.quantity}`)
                    .join(', ');

                return {
                    id: order.id,
                    orderCode: order.id.slice(0, 8).toUpperCase(),
                    primaryLabel: order.restaurantName,
                    secondaryLabel: isOwner
                        ? `Customer: ${order.customerName}`
                        : `${itemsCount} ${itemsCount === 1 ? 'item' : 'items'}`,
                    totalAmount: order.totalAmount,
                    formattedDate: formatOrderDate(order.createdAt),
                    status: order.status,
                    itemsCount,
                    itemsSummary,
                    paymentMethod: order.paymentMethod,
                };
            }),
        [isOwner, visibleOrders],
    );

    const handleToggleOrder = (orderId: string) => {
        setExpandedOrderId((current) => (current === orderId ? null : orderId));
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
            onBrowseRestaurants={!isOwner ? handleBrowseRestaurants : undefined}
        />
    );
};
