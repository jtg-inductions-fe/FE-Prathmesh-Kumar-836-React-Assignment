import { useMemo, useState } from 'react';

import { useNavigate } from 'react-router';

import type { OrdersListItem } from '@components';
import { ROUTES } from '@constants';
import {
    useGetOrdersQuery,
    useGetRestaurantsQuery,
    useUpdateOrderStatusMutation,
} from '@services';
import {
    canTransitionOrderStatus,
    type OrderStatus,
    showNotification,
    updateOrderStatus,
} from '@slices';
import { mergeRecordsById } from '@utils';

import { useAppDispatch, useAppSelector } from './store.hooks';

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

type OrdersPageHookOptions = {
    messages: {
        CUSTOMER_PREFIX: (name: string) => string;
        STATUS_UPDATED: (orderCode: string, status: OrderStatus) => string;
    };
};

/**
 * Encapsulates Orders Portal data fetching, role-based filtering, item formatting, and status updates.
 */
export const useOrdersPage = ({ messages }: OrdersPageHookOptions) => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const currentUser = useAppSelector((state) => state.auth.currentUser);
    const reduxRestaurants = useAppSelector(
        (state) => state.restaurants.restaurants,
    );
    const { data: apiRestaurants, isError: isRestaurantsError } =
        useGetRestaurantsQuery(undefined, {
            refetchOnMountOrArgChange: true,
        });

    const restaurants = useMemo(
        () =>
            mergeRecordsById(
                reduxRestaurants,
                !isRestaurantsError ? apiRestaurants : undefined,
            ),
        [apiRestaurants, isRestaurantsError, reduxRestaurants],
    );

    const reduxOrders = useAppSelector((state) => state.orders.orders);
    const {
        data: apiOrders,
        isLoading: isOrdersLoading,
        isError: isOrdersError,
    } = useGetOrdersQuery(undefined, {
        refetchOnMountOrArgChange: true,
    });
    const [updateOrderStatusRequest] = useUpdateOrderStatusMutation();
    const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);
    const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

    const orders = useMemo(
        () =>
            mergeRecordsById(
                reduxOrders,
                !isOrdersError ? apiOrders : undefined,
                (localOrder, remoteOrder) =>
                    new Date(remoteOrder.updatedAt).getTime() >=
                    new Date(localOrder.updatedAt).getTime(),
            ),
        [apiOrders, isOrdersError, reduxOrders],
    );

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
                        ? messages.CUSTOMER_PREFIX(order.customerName)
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
        [isOwner, messages, visibleOrders],
    );

    const handleToggleOrder = (orderId: string) => {
        setExpandedOrderId((current) => (current === orderId ? null : orderId));
    };

    const handleUpdateOrderStatus = (
        orderId: string,
        nextStatus: OrderStatus,
    ) => {
        if (!isOwner || updatingOrderId) {
            return;
        }

        const targetOrder = visibleOrders.find((order) => order.id === orderId);

        if (
            !targetOrder ||
            !canTransitionOrderStatus(targetOrder.status, nextStatus)
        ) {
            return;
        }

        const submitStatusUpdate = async () => {
            setUpdatingOrderId(orderId);
            const updatedAt = new Date().toISOString();

            dispatch(updateOrderStatus({ orderId, status: nextStatus }));

            // Sync status to mock API when available; localStorage state updates immediately.
            await updateOrderStatusRequest({
                orderId,
                status: nextStatus,
                updatedAt,
            })
                .unwrap()
                .catch(() => undefined);

            const orderCode = `ORD-${orderId.slice(0, 4).toUpperCase()}`;
            dispatch(
                showNotification({
                    message: messages.STATUS_UPDATED(orderCode, nextStatus),
                    severity: nextStatus === 'Rejected' ? 'warning' : 'success',
                }),
            );
            setUpdatingOrderId(null);
        };

        void submitStatusUpdate();
    };

    const handleBrowseRestaurants = () => {
        void navigate(ROUTES.RESTAURANTS);
    };

    return {
        orders: orderListItems,
        expandedOrderId,
        isOwner,
        isLoading: isOrdersLoading && reduxOrders.length === 0,
        updatingOrderId,
        handleToggleOrder,
        handleUpdateOrderStatus,
        handleBrowseRestaurants,
    };
};
