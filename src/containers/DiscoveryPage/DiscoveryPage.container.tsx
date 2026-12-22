import { type FormEvent, useCallback, useMemo, useState } from 'react';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import AddIcon from '@mui/icons-material/Add';
import { Button } from '@mui/material';

import {
    ConfirmDialog,
    type DietaryFilterOption,
    DiscoveryPage,
    type DiscoveryRestaurantItem,
    RestaurantFormDialog,
    type RestaurantFormMode,
} from '@components';
import { ROUTES } from '@constants';
import { useAppDispatch, useAppSelector } from '@hooks';
import {
    addRestaurant,
    DEFAULT_STORE_HOURS,
    deleteRestaurant,
    type DietaryType,
    parseCuisinesInput,
    type Restaurant,
    restaurantFormSchema,
    type RestaurantFormValues,
    showNotification,
    updateRestaurant,
} from '@slices';
import { useDebouncedValue } from '@utils';

import {
    DEFAULT_RESTAURANT_RATING,
    DISCOVERY_TEXT,
    SEARCH_DEBOUNCE_MS,
} from './DiscoveryPage.constants';

const EMPTY_FORM_VALUES: RestaurantFormValues = {
    name: '',
    cuisines: '',
    address: '',
    deliveryTimeLabel: '',
    dietaryType: 'both',
    imageUrl: '',
    isOpen: true,
};

const matchesDietaryFilter = (
    dietaryType: DietaryType,
    filter: DietaryFilterOption,
): boolean => {
    if (filter === 'all') {
        return true;
    }

    if (filter === 'veg') {
        return dietaryType === 'veg';
    }

    return dietaryType === filter || dietaryType === 'both';
};

/**
 * Smart restaurant discovery container managing role-based visibility, debounced search + dietary filtering, and owner CRUD dialogs.
 */
export const DiscoveryPageContainer = () => {
    const dispatch = useAppDispatch();
    const currentUser = useAppSelector((state) => state.auth.currentUser);
    const restaurants = useAppSelector(
        (state) => state.restaurants.restaurants,
    );

    const isOwner = currentUser?.role === 'owner';

    const [searchQuery, setSearchQuery] = useState('');
    const [dietaryFilter, setDietaryFilter] =
        useState<DietaryFilterOption>('all');
    const [formDialogOpen, setFormDialogOpen] = useState(false);
    const [formMode, setFormMode] = useState<RestaurantFormMode>('create');
    const [editingRestaurant, setEditingRestaurant] =
        useState<Restaurant | null>(null);
    const [restaurantPendingDelete, setRestaurantPendingDelete] =
        useState<Restaurant | null>(null);

    const debouncedSearchQuery = useDebouncedValue(
        searchQuery,
        SEARCH_DEBOUNCE_MS,
    );

    const restaurantForm = useForm<RestaurantFormValues>({
        resolver: zodResolver(restaurantFormSchema),
        defaultValues: EMPTY_FORM_VALUES,
        mode: 'onTouched',
    });

    const roleVisibleRestaurants = useMemo(
        () =>
            isOwner
                ? restaurants.filter(
                      (restaurant) => restaurant.ownerId === currentUser?.id,
                  )
                : restaurants,
        [isOwner, restaurants, currentUser?.id],
    );

    const handleOpenCreateDialog = () => {
        setFormMode('create');
        setEditingRestaurant(null);
        restaurantForm.reset(EMPTY_FORM_VALUES);
        setFormDialogOpen(true);
    };

    const handleOpenEditDialog = useCallback(
        (restaurant: Restaurant) => {
            setFormMode('edit');
            setEditingRestaurant(restaurant);
            restaurantForm.reset({
                name: restaurant.name,
                cuisines: restaurant.cuisines.join(', '),
                address: restaurant.address,
                deliveryTimeLabel: restaurant.deliveryTimeLabel,
                dietaryType: restaurant.dietaryType,
                imageUrl: restaurant.imageUrl,
                isOpen: restaurant.isOpen,
            });
            setFormDialogOpen(true);
        },
        [restaurantForm],
    );

    const handleCloseFormDialog = () => {
        setFormDialogOpen(false);
        setEditingRestaurant(null);
    };

    const handleSaveRestaurant = (values: RestaurantFormValues) => {
        const trimmedName = values.name.trim();
        const parsedCuisines = parseCuisinesInput(values.cuisines);

        if (formMode === 'edit' && editingRestaurant) {
            dispatch(
                updateRestaurant({
                    ...editingRestaurant,
                    name: trimmedName,
                    cuisines: parsedCuisines,
                    address: values.address.trim(),
                    deliveryTimeLabel: values.deliveryTimeLabel.trim(),
                    dietaryType: values.dietaryType,
                    imageUrl: values.imageUrl.trim(),
                    isOpen: values.isOpen,
                }),
            );
            dispatch(
                showNotification({
                    message:
                        DISCOVERY_TEXT.NOTIFICATIONS.UPDATE_SUCCESS(
                            trimmedName,
                        ),
                    severity: 'success',
                }),
            );
            handleCloseFormDialog();
            return;
        }

        if (!currentUser) {
            return;
        }

        dispatch(
            addRestaurant({
                id: crypto.randomUUID(),
                ownerId: currentUser.id,
                name: trimmedName,
                cuisines: parsedCuisines,
                address: values.address.trim(),
                rating: DEFAULT_RESTAURANT_RATING,
                deliveryTimeLabel: values.deliveryTimeLabel.trim(),
                dietaryType: values.dietaryType,
                imageUrl: values.imageUrl.trim(),
                isOpen: values.isOpen,
                storeHours: DEFAULT_STORE_HOURS,
                createdAt: new Date().toISOString(),
            }),
        );
        dispatch(
            showNotification({
                message:
                    DISCOVERY_TEXT.NOTIFICATIONS.CREATE_SUCCESS(trimmedName),
                severity: 'success',
            }),
        );
        handleCloseFormDialog();
    };

    const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
        void restaurantForm.handleSubmit(handleSaveRestaurant)(event);
    };

    const handleConfirmDelete = () => {
        if (!restaurantPendingDelete) {
            return;
        }

        dispatch(deleteRestaurant(restaurantPendingDelete.id));
        dispatch(
            showNotification({
                message: DISCOVERY_TEXT.NOTIFICATIONS.DELETE_SUCCESS(
                    restaurantPendingDelete.name,
                ),
                severity: 'success',
            }),
        );
        setRestaurantPendingDelete(null);
    };

    const filteredRestaurants = useMemo<DiscoveryRestaurantItem[]>(() => {
        const normalizedQuery = debouncedSearchQuery.trim().toLowerCase();

        return roleVisibleRestaurants
            .filter(
                (restaurant) =>
                    (!normalizedQuery ||
                        restaurant.name
                            .toLowerCase()
                            .includes(normalizedQuery)) &&
                    matchesDietaryFilter(restaurant.dietaryType, dietaryFilter),
            )
            .map((restaurant) => ({
                id: restaurant.id,
                name: restaurant.name,
                cuisines: restaurant.cuisines,
                rating: restaurant.rating,
                deliveryTimeLabel: restaurant.deliveryTimeLabel,
                dietaryType: restaurant.dietaryType,
                imageUrl: restaurant.imageUrl,
                isOpen: restaurant.isOpen,
                detailsPath: ROUTES.RESTAURANT_DETAILS(restaurant.id),
                onEdit: isOwner
                    ? () => handleOpenEditDialog(restaurant)
                    : undefined,
                onDelete: isOwner
                    ? () => setRestaurantPendingDelete(restaurant)
                    : undefined,
            }));
    }, [
        roleVisibleRestaurants,
        debouncedSearchQuery,
        dietaryFilter,
        isOwner,
        handleOpenEditDialog,
    ]);

    const handleClearSearch = () => {
        setSearchQuery('');
    };

    const handleResetFilters = () => {
        setSearchQuery('');
        setDietaryFilter('all');
    };

    return (
        <>
            <DiscoveryPage
                restaurants={filteredRestaurants}
                hasAnyRestaurants={roleVisibleRestaurants.length > 0}
                searchQuery={searchQuery}
                dietaryFilter={dietaryFilter}
                onSearchChange={setSearchQuery}
                onClearSearch={handleClearSearch}
                onDietaryFilterChange={setDietaryFilter}
                onResetFilters={handleResetFilters}
                toolbarAction={
                    isOwner ? (
                        <Button
                            variant="contained"
                            startIcon={<AddIcon />}
                            onClick={handleOpenCreateDialog}
                        >
                            {DISCOVERY_TEXT.ADD_RESTAURANT_LABEL}
                        </Button>
                    ) : undefined
                }
                emptyActionLabel={
                    isOwner ? DISCOVERY_TEXT.ADD_RESTAURANT_LABEL : undefined
                }
                onEmptyAction={isOwner ? handleOpenCreateDialog : undefined}
                searchPlaceholder={DISCOVERY_TEXT.SEARCH_PLACEHOLDER}
                searchAriaLabel={DISCOVERY_TEXT.SEARCH_ARIA_LABEL}
                clearSearchAriaLabel={DISCOVERY_TEXT.CLEAR_SEARCH_ARIA_LABEL}
                dietaryFilterAriaLabel={
                    DISCOVERY_TEXT.DIETARY_FILTER_ARIA_LABEL
                }
                emptyTitle={
                    isOwner
                        ? DISCOVERY_TEXT.OWNER_EMPTY_TITLE
                        : DISCOVERY_TEXT.CUSTOMER_EMPTY_TITLE
                }
                emptyDescription={
                    isOwner
                        ? DISCOVERY_TEXT.OWNER_EMPTY_DESCRIPTION
                        : DISCOVERY_TEXT.CUSTOMER_EMPTY_DESCRIPTION
                }
                noResultsTitle={DISCOVERY_TEXT.NO_RESULTS_TITLE}
                noResultsDescription={DISCOVERY_TEXT.NO_RESULTS_DESCRIPTION}
                resetFiltersLabel={DISCOVERY_TEXT.RESET_FILTERS_LABEL}
            />

            <RestaurantFormDialog
                isOpen={formDialogOpen}
                mode={formMode}
                control={restaurantForm.control}
                isSubmitting={restaurantForm.formState.isSubmitting}
                onClose={handleCloseFormDialog}
                onSubmit={handleFormSubmit}
            />

            <ConfirmDialog
                isOpen={Boolean(restaurantPendingDelete)}
                title={DISCOVERY_TEXT.DELETE_DIALOG.TITLE}
                message={
                    restaurantPendingDelete
                        ? DISCOVERY_TEXT.DELETE_DIALOG.MESSAGE(
                              restaurantPendingDelete.name,
                          )
                        : ''
                }
                confirmLabel={DISCOVERY_TEXT.DELETE_DIALOG.CONFIRM_LABEL}
                cancelLabel={DISCOVERY_TEXT.DELETE_DIALOG.CANCEL_LABEL}
                isDestructive
                handleConfirm={handleConfirmDelete}
                handleCancel={() => setRestaurantPendingDelete(null)}
            />
        </>
    );
};
