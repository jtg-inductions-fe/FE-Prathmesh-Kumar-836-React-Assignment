import { useMemo } from 'react';

import { useNavigate } from 'react-router';

import type { CartPageItem } from '@components';
import { ROUTES } from '@constants';
import {
    addToCart,
    calculateBookingFee,
    calculateCartSubtotal,
    clearCart,
    createOrder,
    decrementCartItem,
    getCartItemCount,
    type MenuItem,
    removeFromCart,
    showNotification,
} from '@slices';

import { useAppDispatch, useAppSelector } from './store.hooks';

type CartPageHookOptions = {
    paymentMethod: string;
    messages: {
        ITEM_REMOVED: (name: string) => string;
        CART_CLEARED: string;
        MAX_STOCK_REACHED: (name: string, stock: number) => string;
        ORDER_PLACED: string;
    };
};

/**
 * Encapsulates customer cart item resolution, fee calculation, quantity updates, and order placement.
 */
export const useCartPage = ({
    paymentMethod,
    messages,
}: CartPageHookOptions) => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const currentUser = useAppSelector((state) => state.auth.currentUser);
    const cart = useAppSelector((state) => state.cart);
    const restaurants = useAppSelector(
        (state) => state.restaurants.restaurants,
    );
    const menuItems = useAppSelector((state) => state.restaurants.menuItems);

    const menuItemsById = useMemo(() => {
        const map = new Map<string, MenuItem>();

        for (const item of menuItems) {
            map.set(item.id, item);
        }

        return map;
    }, [menuItems]);

    const cartPageItems = useMemo<CartPageItem[]>(
        () =>
            cart.items.flatMap((entry) => {
                const menuItem = menuItemsById.get(entry.menuItemId);

                if (!menuItem) {
                    return [];
                }

                return [
                    {
                        menuItemId: entry.menuItemId,
                        name: menuItem.name,
                        imageUrl: menuItem.imageUrl,
                        isVeg: menuItem.isVeg,
                        price: menuItem.price,
                        stock: menuItem.stock,
                        quantity: entry.quantity,
                        lineTotal: menuItem.price * entry.quantity,
                    },
                ];
            }),
        [cart.items, menuItemsById],
    );

    const restaurant = useMemo(
        () =>
            cart.restaurantId
                ? (restaurants.find(
                      (entry) => entry.id === cart.restaurantId,
                  ) ?? null)
                : null,
        [cart.restaurantId, restaurants],
    );

    const totalItemsCount = useMemo(
        () => getCartItemCount(cart.items),
        [cart.items],
    );

    const subtotal = useMemo(
        () => calculateCartSubtotal(cartPageItems),
        [cartPageItems],
    );

    const bookingFee = useMemo(() => calculateBookingFee(subtotal), [subtotal]);
    const totalAmount = Number((subtotal + bookingFee).toFixed(2));

    const handleIncrementItem = (menuItemId: string) => {
        if (!cart.restaurantId) {
            return;
        }

        const menuItem = menuItemsById.get(menuItemId);

        if (!menuItem) {
            return;
        }

        const currentEntry = cart.items.find(
            (entry) => entry.menuItemId === menuItemId,
        );
        const currentQty = currentEntry?.quantity ?? 0;

        if (currentQty >= menuItem.stock) {
            dispatch(
                showNotification({
                    message: messages.MAX_STOCK_REACHED(
                        menuItem.name,
                        menuItem.stock,
                    ),
                    severity: 'warning',
                }),
            );
            return;
        }

        dispatch(
            addToCart({
                restaurantId: cart.restaurantId,
                menuItemId,
                maxStock: menuItem.stock,
            }),
        );
    };

    const handleDecrementItem = (menuItemId: string) => {
        dispatch(decrementCartItem(menuItemId));
    };

    const handleRemoveItem = (menuItemId: string) => {
        const target = menuItemsById.get(menuItemId);
        dispatch(removeFromCart(menuItemId));

        if (target) {
            dispatch(
                showNotification({
                    message: messages.ITEM_REMOVED(target.name),
                    severity: 'info',
                }),
            );
        }
    };

    const handleClearCart = () => {
        dispatch(clearCart());
        dispatch(
            showNotification({
                message: messages.CART_CLEARED,
                severity: 'info',
            }),
        );
    };

    const handleBrowseRestaurants = () => {
        void navigate(ROUTES.RESTAURANTS);
    };

    const handlePlaceOrder = () => {
        if (!currentUser || !restaurant || cartPageItems.length === 0) {
            return;
        }

        const now = new Date().toISOString();

        dispatch(
            createOrder({
                id: crypto.randomUUID(),
                customerId: currentUser.id,
                customerName: currentUser.name,
                restaurantId: restaurant.id,
                restaurantName: restaurant.name,
                items: cartPageItems.map((item) => ({
                    menuItemId: item.menuItemId,
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity,
                    isVeg: item.isVeg,
                })),
                couponCode: cart.appliedCouponCode,
                discountAmount: 0,
                subtotal,
                bookingFee,
                totalAmount,
                status: 'Pending',
                paymentMethod,
                createdAt: now,
                updatedAt: now,
            }),
        );

        dispatch(
            showNotification({
                message: messages.ORDER_PLACED,
                severity: 'success',
            }),
        );
        void navigate(ROUTES.ORDERS);
    };

    return {
        restaurantName: restaurant?.name ?? null,
        restaurantPath: restaurant
            ? ROUTES.RESTAURANT_DETAILS(restaurant.id)
            : null,
        items: cartPageItems,
        totalItemsCount,
        subtotal,
        bookingFee,
        totalAmount,
        handleIncrementItem,
        handleDecrementItem,
        handleRemoveItem,
        handleClearCart,
        handlePlaceOrder,
        handleBrowseRestaurants,
    };
};
