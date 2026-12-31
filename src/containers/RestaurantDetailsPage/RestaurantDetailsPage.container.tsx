import { useMemo, useState } from 'react';

import { useNavigate, useParams } from 'react-router';

import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { Button, IconButton } from '@mui/material';

import {
    ConfirmDialog,
    MenuItemFormDialog,
    type RestaurantBannerProps,
    type RestaurantDetailsMenuItem,
    RestaurantDetailsPage,
    StoreHoursDialog,
} from '@components';
import { ROUTES } from '@constants';
import {
    useAppSelector,
    useCustomerMenuCart,
    useMenuItemCrud,
    useStoreHoursEditor,
} from '@hooks';
import { useGetMenuItemsQuery, useGetRestaurantsQuery } from '@services';
import { MENU_CATEGORIES } from '@slices';
import { mergeRecordsById } from '@utils';

import {
    CART_ADD_NOTIFICATION_GROUP_PREFIX,
    CART_TOAST_DEBOUNCE_MS,
    DETAILS_TEXT,
} from './RestaurantDetailsPage.constants';
import {
    getInitialCategory,
    getTodayHoursSummary,
    normalizeStoreHours,
} from './RestaurantDetailsPage.helpers';

/**
 * Smart container for the Restaurant Details & Menu page coordinating category tabs, customer cart actions, and owner management.
 */
export const RestaurantDetailsPageContainer = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const currentUser = useAppSelector((state) => state.auth.currentUser);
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

    const restaurant = useMemo(
        () => restaurants.find((entry) => entry.id === id) ?? null,
        [restaurants, id],
    );

    const isCustomer = currentUser?.role === 'customer';
    const isOwnRestaurant = Boolean(
        restaurant &&
            currentUser?.role === 'owner' &&
            restaurant.ownerId === currentUser.id,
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

    const activeCategory =
        categorySelection.restaurantId === id
            ? categorySelection.category
            : getInitialCategory(restaurantMenuItems);

    const menuCrud = useMenuItemCrud({
        restaurantId: restaurant?.id,
        isOwnRestaurant,
        activeCategory,
        onCategorySaved: (category) => {
            if (restaurant) {
                setCategorySelection({ restaurantId: restaurant.id, category });
            }
        },
        notifications: DETAILS_TEXT.NOTIFICATIONS,
    });

    const storeHours = useStoreHoursEditor({
        restaurant,
        isOwnRestaurant,
        normalizeHours: normalizeStoreHours,
        onSuccessMessage: DETAILS_TEXT.NOTIFICATIONS.STORE_HOURS_UPDATED,
    });

    const customerCart = useCustomerMenuCart({
        restaurant,
        restaurants,
        isCustomer,
        toastDebounceMs: CART_TOAST_DEBOUNCE_MS,
        toastGroupPrefix: CART_ADD_NOTIFICATION_GROUP_PREFIX,
        defaultOtherRestaurant: DETAILS_TEXT.DEFAULT_OTHER_RESTAURANT,
        notifications: DETAILS_TEXT.NOTIFICATIONS,
    });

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
                    cartQuantity:
                        customerCart.cartQuantityByItemId.get(item.id) ?? 0,
                    onAddToCart: isCustomer
                        ? () => customerCart.handleAddToCart(item)
                        : undefined,
                    onDecrementFromCart: isCustomer
                        ? () => customerCart.handleDecrementFromCart(item.id)
                        : undefined,
                    onStockChange: isOwnRestaurant
                        ? (nextStock) =>
                              menuCrud.handleOwnerStockChange(item, nextStock)
                        : undefined,
                    ownerActions: isOwnRestaurant ? (
                        <>
                            <IconButton
                                size="small"
                                aria-label={DETAILS_TEXT.EDIT_ITEM_ARIA(
                                    item.name,
                                )}
                                onClick={() =>
                                    menuCrud.handleOpenEditMenuItem(item)
                                }
                            >
                                <EditOutlinedIcon fontSize="small" />
                            </IconButton>
                            <IconButton
                                size="small"
                                color="error"
                                aria-label={DETAILS_TEXT.DELETE_ITEM_ARIA(
                                    item.name,
                                )}
                                onClick={() =>
                                    menuCrud.requestDeleteMenuItem(item)
                                }
                            >
                                <DeleteOutlineOutlinedIcon fontSize="small" />
                            </IconButton>
                        </>
                    ) : undefined,
                })),
        [
            restaurantMenuItems,
            activeCategory,
            customerCart,
            isCustomer,
            isOwnRestaurant,
            menuCrud,
        ],
    );

    return (
        <>
            <RestaurantDetailsPage
                restaurant={bannerProps}
                bannerActions={
                    isOwnRestaurant ? (
                        <>
                            <Button
                                variant="outlined"
                                startIcon={<AccessTimeOutlinedIcon />}
                                onClick={storeHours.handleOpenStoreHours}
                            >
                                {DETAILS_TEXT.EDIT_STORE_HOURS_LABEL}
                            </Button>
                            <Button
                                variant="contained"
                                startIcon={<AddIcon />}
                                onClick={menuCrud.handleOpenCreateMenuItem}
                            >
                                {DETAILS_TEXT.ADD_MENU_ITEM_LABEL}
                            </Button>
                        </>
                    ) : undefined
                }
                categories={MENU_CATEGORIES}
                activeCategory={activeCategory}
                onCategoryChange={(nextCategory) =>
                    setCategorySelection({
                        restaurantId: id,
                        category: nextCategory,
                    })
                }
                menuItems={categoryMenuItems}
                backPath={ROUTES.RESTAURANTS}
                onBackClick={() => void navigate(ROUTES.RESTAURANTS)}
                cartItemCount={isCustomer ? customerCart.totalCartCount : 0}
                cartPath={isCustomer ? ROUTES.CART : undefined}
            />

            <MenuItemFormDialog
                isOpen={menuCrud.isFormOpen}
                mode={menuCrud.formMode}
                control={menuCrud.control}
                categories={MENU_CATEGORIES}
                onClose={menuCrud.handleCloseFormDialog}
                onSubmit={menuCrud.handleFormSubmit}
            />

            <StoreHoursDialog
                isOpen={storeHours.isStoreHoursOpen}
                restaurantName={restaurant?.name ?? ''}
                control={storeHours.control}
                onClose={storeHours.handleCloseStoreHours}
                onSubmit={storeHours.handleStoreHoursSubmit}
            />

            <ConfirmDialog
                isOpen={Boolean(menuCrud.menuItemPendingDelete)}
                isDestructive
                title={DETAILS_TEXT.DELETE_DIALOG.TITLE}
                message={
                    menuCrud.menuItemPendingDelete
                        ? DETAILS_TEXT.DELETE_DIALOG.MESSAGE(
                              menuCrud.menuItemPendingDelete.name,
                          )
                        : ''
                }
                confirmLabel={DETAILS_TEXT.DELETE_DIALOG.CONFIRM_LABEL}
                cancelLabel={DETAILS_TEXT.DELETE_DIALOG.CANCEL_LABEL}
                handleConfirm={menuCrud.handleConfirmDeleteMenuItem}
                handleCancel={menuCrud.handleCancelDeleteMenuItem}
            />

            <ConfirmDialog
                isOpen={Boolean(customerCart.pendingSwitchItem)}
                title={DETAILS_TEXT.CART_SWITCH_DIALOG.TITLE}
                message={
                    restaurant
                        ? DETAILS_TEXT.CART_SWITCH_DIALOG.MESSAGE(
                              customerCart.activeCartRestaurantName,
                              restaurant.name,
                          )
                        : ''
                }
                confirmLabel={DETAILS_TEXT.CART_SWITCH_DIALOG.CONFIRM_LABEL}
                cancelLabel={DETAILS_TEXT.CART_SWITCH_DIALOG.CANCEL_LABEL}
                handleConfirm={customerCart.handleConfirmRestaurantSwitch}
                handleCancel={customerCart.handleCancelRestaurantSwitch}
            />
        </>
    );
};
