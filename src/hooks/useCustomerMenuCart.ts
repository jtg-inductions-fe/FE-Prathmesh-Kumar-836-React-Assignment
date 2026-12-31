import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import {
    addToCart,
    decrementCartItem,
    type MenuItem,
    type Restaurant,
    showNotification,
} from '@slices';

import { useAppDispatch, useAppSelector } from './store.hooks';

type CustomerMenuCartOptions = {
    restaurant: Restaurant | null;
    restaurants: Restaurant[];
    isCustomer: boolean;
    toastDebounceMs: number;
    toastGroupPrefix: string;
    defaultOtherRestaurant: string;
    notifications: {
        ADDED_TO_CART: (name: string, quantity?: number) => string;
        MAX_STOCK_REACHED: (name: string, stock: number) => string;
        OUT_OF_STOCK: (name: string) => string;
    };
};

/**
 * Encapsulates customer menu cart interactions, restaurant-switch prompt, and debounced add-to-cart toasts.
 */
export const useCustomerMenuCart = ({
    restaurant,
    restaurants,
    isCustomer,
    toastDebounceMs,
    toastGroupPrefix,
    defaultOtherRestaurant,
    notifications,
}: CustomerMenuCartOptions) => {
    const dispatch = useAppDispatch();
    const cart = useAppSelector((state) => state.cart);
    const notification = useAppSelector((state) => state.ui.notification);

    const [pendingSwitchItem, setPendingSwitchItem] = useState<MenuItem | null>(
        null,
    );

    const pendingAddToastRef = useRef<{
        itemId: string;
        itemName: string;
        count: number;
        timerId: ReturnType<typeof setTimeout> | null;
    } | null>(null);
    const activeAddToastRef = useRef<{
        groupKey: string;
        count: number;
    } | null>(null);
    const notificationStateRef = useRef({
        isOpen: notification.isOpen,
        groupKey: notification.groupKey,
    });

    useEffect(() => {
        notificationStateRef.current = {
            isOpen: notification.isOpen,
            groupKey: notification.groupKey,
        };

        if (!notification.isOpen) {
            activeAddToastRef.current = null;
        }
    }, [notification.groupKey, notification.isOpen]);

    const clearPendingAddToast = useCallback(() => {
        if (pendingAddToastRef.current?.timerId) {
            clearTimeout(pendingAddToastRef.current.timerId);
        }
        pendingAddToastRef.current = null;
    }, []);

    useEffect(() => clearPendingAddToast, [clearPendingAddToast]);

    const flushPendingAddToast = useCallback(() => {
        const pending = pendingAddToastRef.current;
        if (!pending) {
            return;
        }

        if (pending.timerId) {
            clearTimeout(pending.timerId);
        }
        pendingAddToastRef.current = null;

        const groupKey = `${toastGroupPrefix}${pending.itemId}`;
        const { isOpen, groupKey: openGroupKey } = notificationStateRef.current;
        const previousCount =
            isOpen &&
            openGroupKey === groupKey &&
            activeAddToastRef.current?.groupKey === groupKey
                ? activeAddToastRef.current.count
                : 0;
        const nextCount = previousCount + pending.count;

        activeAddToastRef.current = { groupKey, count: nextCount };

        dispatch(
            showNotification({
                message: notifications.ADDED_TO_CART(
                    pending.itemName,
                    nextCount,
                ),
                severity: 'success',
                groupKey,
            }),
        );
    }, [dispatch, notifications, toastGroupPrefix]);

    const scheduleCartAddNotification = useCallback(
        (item: MenuItem) => {
            const existing = pendingAddToastRef.current;
            if (existing && existing.itemId !== item.id) {
                flushPendingAddToast();
            } else if (existing?.timerId) {
                clearTimeout(existing.timerId);
            }

            const nextPendingCount =
                pendingAddToastRef.current?.itemId === item.id
                    ? pendingAddToastRef.current.count + 1
                    : 1;

            const timerId = setTimeout(() => {
                flushPendingAddToast();
            }, toastDebounceMs);

            pendingAddToastRef.current = {
                itemId: item.id,
                itemName: item.name,
                count: nextPendingCount,
                timerId,
            };
        },
        [flushPendingAddToast, toastDebounceMs],
    );

    const cartQuantityByItemId = useMemo(() => {
        const map = new Map<string, number>();

        if (!restaurant || cart.restaurantId !== restaurant.id) {
            return map;
        }

        for (const entry of cart.items) {
            map.set(entry.menuItemId, entry.quantity);
        }

        return map;
    }, [cart.items, cart.restaurantId, restaurant]);

    const totalCartCount = useMemo(
        () => cart.items.reduce((sum, entry) => sum + entry.quantity, 0),
        [cart.items],
    );

    const activeCartRestaurantName = useMemo(() => {
        if (!cart.restaurantId) {
            return defaultOtherRestaurant;
        }

        return (
            restaurants.find((entry) => entry.id === cart.restaurantId)?.name ??
            defaultOtherRestaurant
        );
    }, [cart.restaurantId, defaultOtherRestaurant, restaurants]);

    const handleAddToCart = useCallback(
        (item: MenuItem) => {
            if (!restaurant || !isCustomer) {
                return;
            }

            if (item.stock <= 0) {
                dispatch(
                    showNotification({
                        message: notifications.OUT_OF_STOCK(item.name),
                        severity: 'error',
                    }),
                );
                return;
            }

            if (
                cart.restaurantId &&
                cart.restaurantId !== restaurant.id &&
                cart.items.length > 0
            ) {
                setPendingSwitchItem(item);
                return;
            }

            const currentQuantity = cartQuantityByItemId.get(item.id) ?? 0;

            if (currentQuantity >= item.stock) {
                clearPendingAddToast();
                dispatch(
                    showNotification({
                        message: notifications.MAX_STOCK_REACHED(
                            item.name,
                            item.stock,
                        ),
                        severity: 'warning',
                    }),
                );
                return;
            }

            dispatch(
                addToCart({
                    restaurantId: restaurant.id,
                    menuItemId: item.id,
                    maxStock: item.stock,
                }),
            );
            scheduleCartAddNotification(item);
        },
        [
            cart.items.length,
            cart.restaurantId,
            cartQuantityByItemId,
            clearPendingAddToast,
            dispatch,
            isCustomer,
            notifications,
            restaurant,
            scheduleCartAddNotification,
        ],
    );

    const handleDecrementFromCart = useCallback(
        (itemId: string) => {
            if (!isCustomer) {
                return;
            }

            dispatch(decrementCartItem(itemId));
        },
        [dispatch, isCustomer],
    );

    const handleConfirmRestaurantSwitch = () => {
        if (!restaurant || !pendingSwitchItem || !isCustomer) {
            return;
        }

        dispatch(
            addToCart({
                restaurantId: restaurant.id,
                menuItemId: pendingSwitchItem.id,
                maxStock: pendingSwitchItem.stock,
            }),
        );
        scheduleCartAddNotification(pendingSwitchItem);
        setPendingSwitchItem(null);
    };

    return {
        pendingSwitchItem,
        cartQuantityByItemId,
        totalCartCount,
        activeCartRestaurantName,
        handleAddToCart,
        handleDecrementFromCart,
        handleConfirmRestaurantSwitch,
        handleCancelRestaurantSwitch: () => setPendingSwitchItem(null),
    };
};
