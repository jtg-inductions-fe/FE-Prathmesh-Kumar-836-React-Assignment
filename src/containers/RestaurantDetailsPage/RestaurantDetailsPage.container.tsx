import {
    type FormEvent,
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react';

import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router';
import { zodResolver } from '@hookform/resolvers/zod';

import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { Button, IconButton } from '@mui/material';

import {
    ConfirmDialog,
    MenuItemFormDialog,
    type MenuItemFormMode,
    type RestaurantBannerProps,
    type RestaurantDetailsMenuItem,
    RestaurantDetailsPage,
    StoreHoursDialog,
} from '@components';
import { ROUTES } from '@constants';
import { useAppDispatch, useAppSelector } from '@hooks';
import {
    addMenuItem,
    addToCart,
    type DailyStoreHours,
    decrementCartItem,
    DEFAULT_STORE_HOURS,
    deleteMenuItem,
    MENU_CATEGORIES,
    type MenuCategory,
    type MenuItem,
    menuItemFormSchema,
    type MenuItemFormValues,
    type Restaurant,
    showNotification,
    storeHoursFormSchema,
    type StoreHoursFormValues,
    updateMenuItem,
    updateMenuItemStock,
    updateRestaurantStoreHours,
} from '@slices';

import {
    CART_ADD_NOTIFICATION_GROUP_PREFIX,
    CART_TOAST_DEBOUNCE_MS,
    DETAILS_TEXT,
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

const resolveMenuCategory = (value: string): MenuCategory =>
    MENU_CATEGORIES.find((category) => category === value) ??
    PREFERRED_DEFAULT_CATEGORY;

const getDefaultMenuItemValues = (
    category: MenuCategory,
): MenuItemFormValues => ({
    name: '',
    description: '',
    category,
    price: '',
    stock: '',
    isVeg: true,
    imageUrl: '',
});

const toMenuItemFormValues = (item: MenuItem): MenuItemFormValues => ({
    name: item.name,
    description: item.description,
    category: item.category,
    price: String(item.price),
    stock: String(item.stock),
    isVeg: item.isVeg,
    imageUrl: item.imageUrl,
});

const normalizeStoreHours = (
    storeHours: DailyStoreHours[],
): DailyStoreHours[] =>
    DEFAULT_STORE_HOURS.map(
        (fallback) =>
            storeHours.find((entry) => entry.day === fallback.day) ?? {
                ...fallback,
            },
    );

/**
 * Smart container for the Restaurant Details & Menu page handling category tabs, customer cart actions, and owner menu management.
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
    const notification = useAppSelector((state) => state.ui.notification);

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

        const groupKey = `${CART_ADD_NOTIFICATION_GROUP_PREFIX}${pending.itemId}`;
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
                message: DETAILS_TEXT.NOTIFICATIONS.ADDED_TO_CART(
                    pending.itemName,
                    nextCount,
                ),
                severity: 'success',
                groupKey,
            }),
        );
    }, [dispatch]);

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
            }, CART_TOAST_DEBOUNCE_MS);

            pendingAddToastRef.current = {
                itemId: item.id,
                itemName: item.name,
                count: nextPendingCount,
                timerId,
            };
        },
        [flushPendingAddToast],
    );

    const restaurant = useMemo(
        () => restaurants.find((entry) => entry.id === id) ?? null,
        [restaurants, id],
    );

    const isCustomer = currentUser?.role !== 'owner';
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
    const [pendingSwitchItem, setPendingSwitchItem] = useState<MenuItem | null>(
        null,
    );
    const [menuItemPendingDelete, setMenuItemPendingDelete] =
        useState<MenuItem | null>(null);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [formMode, setFormMode] = useState<MenuItemFormMode>('create');
    const [editingMenuItem, setEditingMenuItem] = useState<MenuItem | null>(
        null,
    );
    const [isStoreHoursOpen, setIsStoreHoursOpen] = useState(false);

    const activeCategory =
        categorySelection.restaurantId === id
            ? categorySelection.category
            : getInitialCategory(restaurantMenuItems);

    const menuItemForm = useForm<MenuItemFormValues>({
        resolver: zodResolver(menuItemFormSchema),
        defaultValues: getDefaultMenuItemValues(
            resolveMenuCategory(activeCategory),
        ),
        mode: 'onTouched',
    });

    const storeHoursForm = useForm<StoreHoursFormValues>({
        resolver: zodResolver(storeHoursFormSchema),
        defaultValues: {
            storeHours: DEFAULT_STORE_HOURS,
        },
        mode: 'onTouched',
    });

    const handleCategoryChange = (nextCategory: string) => {
        setCategorySelection({ restaurantId: id, category: nextCategory });
    };

    const handleOpenCreateMenuItem = useCallback(() => {
        setFormMode('create');
        setEditingMenuItem(null);
        menuItemForm.reset(
            getDefaultMenuItemValues(resolveMenuCategory(activeCategory)),
        );
        setIsFormOpen(true);
    }, [activeCategory, menuItemForm]);

    const handleOpenEditMenuItem = useCallback(
        (item: MenuItem) => {
            setFormMode('edit');
            setEditingMenuItem(item);
            menuItemForm.reset(toMenuItemFormValues(item));
            setIsFormOpen(true);
        },
        [menuItemForm],
    );

    const handleCloseFormDialog = () => {
        setIsFormOpen(false);
        setEditingMenuItem(null);
    };

    const handleFormValid = (values: MenuItemFormValues) => {
        if (!restaurant || !isOwnRestaurant) {
            return;
        }

        const price = Math.round(Number(values.price) * 100) / 100;
        const stock = Number(values.stock);
        const trimmedName = values.name.trim();
        const trimmedDescription = values.description.trim();
        const trimmedImageUrl = values.imageUrl.trim();

        if (formMode === 'edit' && editingMenuItem) {
            dispatch(
                updateMenuItem({
                    ...editingMenuItem,
                    name: trimmedName,
                    description: trimmedDescription,
                    category: values.category,
                    price,
                    stock,
                    isVeg: values.isVeg,
                    imageUrl: trimmedImageUrl,
                }),
            );
            dispatch(
                showNotification({
                    message:
                        DETAILS_TEXT.NOTIFICATIONS.MENU_ITEM_UPDATED(
                            trimmedName,
                        ),
                    severity: 'success',
                }),
            );
        } else {
            dispatch(
                addMenuItem({
                    id: crypto.randomUUID(),
                    restaurantId: restaurant.id,
                    name: trimmedName,
                    description: trimmedDescription,
                    category: values.category,
                    price,
                    stock,
                    isVeg: values.isVeg,
                    imageUrl: trimmedImageUrl,
                    createdAt: new Date().toISOString(),
                }),
            );
            dispatch(
                showNotification({
                    message:
                        DETAILS_TEXT.NOTIFICATIONS.MENU_ITEM_CREATED(
                            trimmedName,
                        ),
                    severity: 'success',
                }),
            );
        }

        setCategorySelection({
            restaurantId: restaurant.id,
            category: values.category,
        });
        handleCloseFormDialog();
    };

    const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
        void menuItemForm.handleSubmit(handleFormValid)(event);
    };

    const handleOpenStoreHours = () => {
        if (!restaurant || !isOwnRestaurant) {
            return;
        }

        storeHoursForm.reset({
            storeHours: normalizeStoreHours(restaurant.storeHours),
        });
        setIsStoreHoursOpen(true);
    };

    const handleCloseStoreHours = () => {
        setIsStoreHoursOpen(false);
    };

    const handleStoreHoursValid = (values: StoreHoursFormValues) => {
        if (!restaurant || !isOwnRestaurant) {
            return;
        }

        dispatch(
            updateRestaurantStoreHours({
                restaurantId: restaurant.id,
                storeHours: values.storeHours,
            }),
        );
        dispatch(
            showNotification({
                message: DETAILS_TEXT.NOTIFICATIONS.STORE_HOURS_UPDATED(
                    restaurant.name,
                ),
                severity: 'success',
            }),
        );
        handleCloseStoreHours();
    };

    const handleStoreHoursSubmit = (event: FormEvent<HTMLFormElement>) => {
        void storeHoursForm.handleSubmit(handleStoreHoursValid)(event);
    };

    const handleOwnerStockChange = useCallback(
        (item: MenuItem, nextStock: number) => {
            if (!isOwnRestaurant) {
                return;
            }

            dispatch(updateMenuItemStock({ id: item.id, stock: nextStock }));

            if (nextStock === 0 && item.stock > 0) {
                dispatch(
                    showNotification({
                        message:
                            DETAILS_TEXT.NOTIFICATIONS.MENU_ITEM_MARKED_OUT_OF_STOCK(
                                item.name,
                            ),
                        severity: 'warning',
                    }),
                );
            } else if (item.stock === 0 && nextStock > 0) {
                dispatch(
                    showNotification({
                        message: DETAILS_TEXT.NOTIFICATIONS.MENU_ITEM_RESTOCKED(
                            item.name,
                            nextStock,
                        ),
                        severity: 'success',
                    }),
                );
            }
        },
        [dispatch, isOwnRestaurant],
    );

    const handleConfirmDeleteMenuItem = () => {
        if (!menuItemPendingDelete || !isOwnRestaurant) {
            return;
        }

        dispatch(deleteMenuItem(menuItemPendingDelete.id));
        dispatch(
            showNotification({
                message: DETAILS_TEXT.NOTIFICATIONS.MENU_ITEM_DELETED(
                    menuItemPendingDelete.name,
                ),
                severity: 'success',
            }),
        );
        setMenuItemPendingDelete(null);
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
                clearPendingAddToast();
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
            scheduleCartAddNotification(item);
        },
        [
            cart.items.length,
            cart.restaurantId,
            cartQuantityByItemId,
            clearPendingAddToast,
            dispatch,
            restaurant,
            scheduleCartAddNotification,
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
        scheduleCartAddNotification(pendingSwitchItem);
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
                    onStockChange: isOwnRestaurant
                        ? (nextStock) => handleOwnerStockChange(item, nextStock)
                        : undefined,
                    ownerActions: isOwnRestaurant ? (
                        <>
                            <IconButton
                                size="small"
                                aria-label={DETAILS_TEXT.EDIT_ITEM_ARIA(
                                    item.name,
                                )}
                                onClick={() => handleOpenEditMenuItem(item)}
                            >
                                <EditOutlinedIcon fontSize="small" />
                            </IconButton>
                            <IconButton
                                size="small"
                                color="error"
                                aria-label={DETAILS_TEXT.DELETE_ITEM_ARIA(
                                    item.name,
                                )}
                                onClick={() => setMenuItemPendingDelete(item)}
                            >
                                <DeleteOutlineOutlinedIcon fontSize="small" />
                            </IconButton>
                        </>
                    ) : undefined,
                })),
        [
            restaurantMenuItems,
            activeCategory,
            cartQuantityByItemId,
            isCustomer,
            isOwnRestaurant,
            handleAddToCart,
            handleOpenEditMenuItem,
            handleOwnerStockChange,
            dispatch,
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
                                onClick={handleOpenStoreHours}
                            >
                                {DETAILS_TEXT.EDIT_STORE_HOURS_LABEL}
                            </Button>
                            <Button
                                variant="contained"
                                startIcon={<AddIcon />}
                                onClick={handleOpenCreateMenuItem}
                            >
                                {DETAILS_TEXT.ADD_MENU_ITEM_LABEL}
                            </Button>
                        </>
                    ) : undefined
                }
                categories={MENU_CATEGORIES}
                activeCategory={activeCategory}
                onCategoryChange={handleCategoryChange}
                menuItems={categoryMenuItems}
                backPath={ROUTES.RESTAURANTS}
                onBackClick={() => void navigate(ROUTES.RESTAURANTS)}
                cartItemCount={isCustomer ? totalCartCount : 0}
                cartPath={isCustomer ? ROUTES.CART : undefined}
            />

            <MenuItemFormDialog
                isOpen={isFormOpen}
                mode={formMode}
                control={menuItemForm.control}
                categories={MENU_CATEGORIES}
                onClose={handleCloseFormDialog}
                onSubmit={handleFormSubmit}
            />

            <StoreHoursDialog
                isOpen={isStoreHoursOpen}
                restaurantName={restaurant?.name ?? ''}
                control={storeHoursForm.control}
                onClose={handleCloseStoreHours}
                onSubmit={handleStoreHoursSubmit}
            />

            <ConfirmDialog
                isOpen={Boolean(menuItemPendingDelete)}
                isDestructive
                title={DETAILS_TEXT.DELETE_DIALOG.TITLE}
                message={
                    menuItemPendingDelete
                        ? DETAILS_TEXT.DELETE_DIALOG.MESSAGE(
                              menuItemPendingDelete.name,
                          )
                        : ''
                }
                confirmLabel={DETAILS_TEXT.DELETE_DIALOG.CONFIRM_LABEL}
                cancelLabel={DETAILS_TEXT.DELETE_DIALOG.CANCEL_LABEL}
                handleConfirm={handleConfirmDeleteMenuItem}
                handleCancel={() => setMenuItemPendingDelete(null)}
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
