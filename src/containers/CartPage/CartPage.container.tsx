import { useMemo } from 'react';

import { useNavigate } from 'react-router';

import { CartPage, type CartPageItem } from '@components';
import { ROUTES } from '@constants';
import { useAppDispatch, useAppSelector } from '@hooks';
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

import { CART_CONTAINER_MESSAGES } from './CartPage.constants';

/**
 * Smart container for the customer Cart page connecting cart items, menu item details, and remove actions.
 */
export const CartPageContainer = () => {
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
                    message: CART_CONTAINER_MESSAGES.MAX_STOCK_REACHED(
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
                    message: CART_CONTAINER_MESSAGES.ITEM_REMOVED(target.name),
                    severity: 'info',
                }),
            );
        }
    };

    const handleClearCart = () => {
        dispatch(clearCart());
        dispatch(
            showNotification({
                message: CART_CONTAINER_MESSAGES.CART_CLEARED,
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
                paymentMethod: CART_CONTAINER_MESSAGES.PAYMENT_METHOD,
                createdAt: now,
                updatedAt: now,
            }),
        );

        dispatch(
            showNotification({
                message: CART_CONTAINER_MESSAGES.ORDER_PLACED,
                severity: 'success',
            }),
        );
        void navigate(ROUTES.ORDERS);
    };

    return (
        <CartPage
            restaurantName={restaurant?.name ?? null}
            restaurantPath={
                restaurant ? ROUTES.RESTAURANT_DETAILS(restaurant.id) : null
            }
            items={cartPageItems}
            totalItemsCount={totalItemsCount}
            subtotal={subtotal}
            bookingFee={bookingFee}
            totalAmount={totalAmount}
            paymentMethodLabel={CART_CONTAINER_MESSAGES.PAYMENT_METHOD}
            backPath={ROUTES.RESTAURANTS}
            onIncrementItem={handleIncrementItem}
            onDecrementItem={handleDecrementItem}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            onPlaceOrder={handlePlaceOrder}
            onBrowseRestaurants={handleBrowseRestaurants}
        />
    );
};
