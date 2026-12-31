import { useMemo } from 'react';

import { useNavigate } from 'react-router';

import type { CartPageItem } from '@components';
import { ROUTES } from '@constants';
import {
    useCreateOrderMutation,
    useGetMenuItemsQuery,
    useGetRestaurantsQuery,
    useUpdateMenuItemMutation,
} from '@services';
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
import { mergeRecordsById } from '@utils';

import { useAppDispatch, useAppSelector } from './store.hooks';

type CartPageHookOptions = {
    paymentMethod: string;
    messages: {
        ITEM_REMOVED: (name: string) => string;
        CART_CLEARED: string;
        MAX_STOCK_REACHED: (name: string, stock: number) => string;
        ORDER_PLACED: string;
        STOCK_UNAVAILABLE: (name: string) => string;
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
    const [createOrderRequest, { isLoading: isPlacingOrder }] =
        useCreateOrderMutation();
    const [updateMenuItemRequest] = useUpdateMenuItemMutation();

    const currentUser = useAppSelector((state) => state.auth.currentUser);
    const cart = useAppSelector((state) => state.cart);
    const reduxRestaurants = useAppSelector(
        (state) => state.restaurants.restaurants,
    );
    const reduxMenuItems = useAppSelector(
        (state) => state.restaurants.menuItems,
    );
    const { data: apiRestaurants, isError: isRestaurantsError } =
        useGetRestaurantsQuery(undefined, {
            refetchOnMountOrArgChange: true,
        });
    const { data: apiMenuItems, isError: isMenuItemsError } =
        useGetMenuItemsQuery(undefined, {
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

    const menuItems = useMemo(
        () =>
            mergeRecordsById(
                reduxMenuItems,
                !isMenuItemsError ? apiMenuItems : undefined,
            ),
        [apiMenuItems, isMenuItemsError, reduxMenuItems],
    );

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
        if (currentUser?.role !== 'customer' || !cart.restaurantId) {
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
        if (currentUser?.role !== 'customer') {
            return;
        }

        dispatch(decrementCartItem(menuItemId));
    };

    const handleRemoveItem = (menuItemId: string) => {
        if (currentUser?.role !== 'customer') {
            return;
        }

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
        if (currentUser?.role !== 'customer') {
            return;
        }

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
        if (
            !currentUser ||
            currentUser.role !== 'customer' ||
            !restaurant ||
            cartPageItems.length === 0 ||
            isPlacingOrder
        ) {
            return;
        }

        const invalidItem = cartPageItems.find(
            (item) => item.stock <= 0 || item.quantity > item.stock,
        );

        if (invalidItem) {
            dispatch(
                showNotification({
                    message: messages.STOCK_UNAVAILABLE(invalidItem.name),
                    severity: 'error',
                }),
            );
            return;
        }

        const placeOrder = async () => {
            const now = new Date().toISOString();
            const orderPayload = {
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
                status: 'Pending' as const,
                paymentMethod,
                createdAt: now,
                updatedAt: now,
            };

            const savedOrder = await createOrderRequest(orderPayload)
                .unwrap()
                .catch(() => orderPayload);

            dispatch(createOrder(savedOrder));

            for (const cartItem of cartPageItems) {
                const menuItem = menuItemsById.get(cartItem.menuItemId);
                const existsInApi =
                    !isMenuItemsError &&
                    Boolean(
                        apiMenuItems?.some(
                            (apiItem) => apiItem.id === cartItem.menuItemId,
                        ),
                    );

                if (menuItem && existsInApi) {
                    void updateMenuItemRequest({
                        ...menuItem,
                        stock: Math.max(0, menuItem.stock - cartItem.quantity),
                    })
                        .unwrap()
                        .catch(() => undefined);
                }
            }

            dispatch(
                showNotification({
                    message: messages.ORDER_PLACED,
                    severity: 'success',
                }),
            );
            void navigate(ROUTES.ORDERS);
        };

        void placeOrder();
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
        isPlacingOrder,
        handleIncrementItem,
        handleDecrementItem,
        handleRemoveItem,
        handleClearCart,
        handlePlaceOrder,
        handleBrowseRestaurants,
    };
};
