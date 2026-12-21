import { useCallback, useMemo, useState } from 'react';

import { useNavigate, useParams } from 'react-router';

import {
    ConfirmDialog,
    type RestaurantBannerProps,
    type RestaurantDetailsMenuItem,
    RestaurantDetailsPage,
} from '@components';
import { ROUTES } from '@constants';
import { useAppDispatch, useAppSelector } from '@hooks';
import {
    addToCart,
    type DailyStoreHours,
    decrementCartItem,
    type MenuItem,
    type Restaurant,
    showNotification,
} from '@slices';

import {
    DETAILS_TEXT,
    MENU_CATEGORIES,
    PREFERRED_DEFAULT_CATEGORY,
    WEEKDAY_NAMES,
} from './RestaurantDetailsPage.constants';

const formatTimeLabel = (time24: string): string => {
    const [hourText, minuteText] = time24.split(':');
    const hours = Number(hourText);
    const minutes = Number(minuteText);

    if (!Number.isFinite(hours) || !Number.isFinite(minutes)) {
        return time24;
    }

    const period = hours >= 12 ? 'PM' : 'AM';
    const hour12 = hours % 12 || 12;
    return `${hour12}:${String(minutes).padStart(2, '0')} ${period}`;
};

const getTodayHoursSummary = (restaurant: Restaurant): string => {
    if (!restaurant.isOpen) {
        return DETAILS_TEXT.RESTAURANT_CLOSED;
    }

    const todayName = WEEKDAY_NAMES[new Date().getDay()];
    const todayHours: DailyStoreHours | undefined = restaurant.storeHours.find(
        (entry) => entry.day === todayName,
    );

    if (!todayHours || todayHours.isClosed) {
        return DETAILS_TEXT.HOURS_CLOSED_TODAY;
    }

    return DETAILS_TEXT.HOURS_OPEN(
        formatTimeLabel(todayHours.openTime),
        formatTimeLabel(todayHours.closeTime),
    );
};

const getInitialCategory = (items: MenuItem[]): string => {
    if (items.some((item) => item.category === PREFERRED_DEFAULT_CATEGORY)) {
        return PREFERRED_DEFAULT_CATEGORY;
    }

    const firstPopulated = MENU_CATEGORIES.find((category) =>
        items.some((item) => item.category === category),
    );

    return firstPopulated ?? MENU_CATEGORIES[0];
};

/**
 * Smart container for the Restaurant Details & Menu page handling category tabs and customer cart actions.
 */
export const RestaurantDetailsPageContainer = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const currentUser = useAppSelector((state) => state.auth.currentUser);
    const restaurants = useAppSelector(
        (state) => state.restaurants.restaurants,
    );
    const menuItems = useAppSelector((state) => state.restaurants.menuItems);
    const cart = useAppSelector((state) => state.cart);

    const isCustomer = currentUser?.role !== 'owner';

    const restaurant = useMemo(
        () => restaurants.find((entry) => entry.id === id) ?? null,
        [restaurants, id],
    );

    const restaurantMenuItems = useMemo(
        () =>
            restaurant
                ? menuItems.filter(
                      (item) => item.restaurantId === restaurant.id,
                  )
                : [],
        [menuItems, restaurant],
    );

    const [categorySelection, setCategorySelection] = useState<{
        restaurantId: string | undefined;
        category: string;
    }>(() => ({
        restaurantId: id,
        category: getInitialCategory(restaurantMenuItems),
    }));
    const [pendingSwitchItem, setPendingSwitchItem] = useState<MenuItem | null>(
        null,
    );

    const activeCategory =
        categorySelection.restaurantId === id
            ? categorySelection.category
            : getInitialCategory(restaurantMenuItems);

    const handleCategoryChange = (nextCategory: string) => {
        setCategorySelection({ restaurantId: id, category: nextCategory });
    };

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
            return DETAILS_TEXT.DEFAULT_OTHER_RESTAURANT;
        }

        return (
            restaurants.find((entry) => entry.id === cart.restaurantId)?.name ??
            DETAILS_TEXT.DEFAULT_OTHER_RESTAURANT
        );
    }, [cart.restaurantId, restaurants]);

    const bannerProps = useMemo<Omit<RestaurantBannerProps, 'actions'> | null>(
        () =>
            restaurant
                ? {
                      name: restaurant.name,
                      address: restaurant.address,
                      rating: restaurant.rating,
                      dietaryType: restaurant.dietaryType,
                      imageUrl: restaurant.imageUrl,
                      hoursSummary: getTodayHoursSummary(restaurant),
                      cuisines: restaurant.cuisines,
                      deliveryTimeLabel: restaurant.deliveryTimeLabel,
                  }
                : null,
        [restaurant],
    );

    const handleAddToCart = useCallback(
        (item: MenuItem) => {
            if (!restaurant) {
                return;
            }

            if (item.stock <= 0) {
                dispatch(
                    showNotification({
                        message: DETAILS_TEXT.NOTIFICATIONS.OUT_OF_STOCK(
                            item.name,
                        ),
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
                dispatch(
                    showNotification({
                        message: DETAILS_TEXT.NOTIFICATIONS.MAX_STOCK_REACHED(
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
            dispatch(
                showNotification({
                    message: DETAILS_TEXT.NOTIFICATIONS.ADDED_TO_CART(
                        item.name,
                    ),
                    severity: 'success',
                }),
            );
        },
        [
            cart.items.length,
            cart.restaurantId,
            cartQuantityByItemId,
            dispatch,
            restaurant,
        ],
    );

    const handleConfirmRestaurantSwitch = () => {
        if (!restaurant || !pendingSwitchItem) {
            return;
        }

        dispatch(
            addToCart({
                restaurantId: restaurant.id,
                menuItemId: pendingSwitchItem.id,
                maxStock: pendingSwitchItem.stock,
            }),
        );
        dispatch(
            showNotification({
                message: DETAILS_TEXT.NOTIFICATIONS.ADDED_TO_CART(
                    pendingSwitchItem.name,
                ),
                severity: 'success',
            }),
        );
        setPendingSwitchItem(null);
    };

    const categoryMenuItems = useMemo<RestaurantDetailsMenuItem[]>(
        () =>
            restaurantMenuItems
                .filter((item) => item.category === activeCategory)
                .map((item) => ({
                    id: item.id,
                    name: item.name,
                    description: item.description,
                    price: item.price,
                    stock: item.stock,
                    isVeg: item.isVeg,
                    imageUrl: item.imageUrl,
                    cartQuantity: cartQuantityByItemId.get(item.id) ?? 0,
                    onAddToCart: isCustomer
                        ? () => handleAddToCart(item)
                        : undefined,
                    onDecrementFromCart: isCustomer
                        ? () => dispatch(decrementCartItem(item.id))
                        : undefined,
                })),
        [
            restaurantMenuItems,
            activeCategory,
            cartQuantityByItemId,
            isCustomer,
            handleAddToCart,
            dispatch,
        ],
    );

    return (
        <>
            <RestaurantDetailsPage
                restaurant={bannerProps}
                categories={MENU_CATEGORIES}
                activeCategory={activeCategory}
                onCategoryChange={handleCategoryChange}
                menuItems={categoryMenuItems}
                backPath={ROUTES.RESTAURANTS}
                onBackClick={() => void navigate(ROUTES.RESTAURANTS)}
                cartItemCount={isCustomer ? totalCartCount : 0}
                cartPath={isCustomer ? ROUTES.CART : undefined}
            />

            <ConfirmDialog
                isOpen={Boolean(pendingSwitchItem)}
                title={DETAILS_TEXT.CART_SWITCH_DIALOG.TITLE}
                message={
                    restaurant
                        ? DETAILS_TEXT.CART_SWITCH_DIALOG.MESSAGE(
                              activeCartRestaurantName,
                              restaurant.name,
                          )
                        : ''
                }
                confirmLabel={DETAILS_TEXT.CART_SWITCH_DIALOG.CONFIRM_LABEL}
                cancelLabel={DETAILS_TEXT.CART_SWITCH_DIALOG.CANCEL_LABEL}
                handleConfirm={handleConfirmRestaurantSwitch}
                handleCancel={() => setPendingSwitchItem(null)}
            />
        </>
    );
};
