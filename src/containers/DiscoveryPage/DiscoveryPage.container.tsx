import { useMemo, useState } from 'react';

import AddIcon from '@mui/icons-material/Add';
import { Button } from '@mui/material';

import {
    ConfirmDialog,
    DiscoveryPage,
    RestaurantCard,
    RestaurantFormDialog,
    SearchFilterBar,
} from '@components';
import { ROUTES } from '@constants';
import { useAppSelector, useDebouncedValue, useRestaurantCrud } from '@hooks';
import type { DietaryType } from '@slices';

import {
    DEFAULT_RESTAURANT_RATING,
    DIETARY_FILTER_OPTIONS,
    type DietaryFilterOption,
    DISCOVERY_TEXT,
    SEARCH_DEBOUNCE_MS,
} from './DiscoveryPage.constants';

const matchesDietaryFilter = (
    dietaryType: DietaryType,
    filter: DietaryFilterOption,
): boolean => {
    if (filter === 'all') {
        return true;
    }

    return dietaryType === filter || dietaryType === 'both';
};

/**
 * Smart restaurant discovery container managing role visibility, debounced filtering, and owner CRUD dialogs.
 */
export const DiscoveryPageContainer = () => {
    const currentUser = useAppSelector((state) => state.auth.currentUser);
    const restaurants = useAppSelector(
        (state) => state.restaurants.restaurants,
    );

    const isOwner = currentUser?.role === 'owner';
    const [searchQuery, setSearchQuery] = useState('');
    const [dietaryFilter, setDietaryFilter] =
        useState<DietaryFilterOption>('all');
    const debouncedSearchQuery = useDebouncedValue(
        searchQuery,
        SEARCH_DEBOUNCE_MS,
    );

    const crud = useRestaurantCrud({
        ownerId: currentUser?.id,
        defaultRating: DEFAULT_RESTAURANT_RATING,
        notifications: DISCOVERY_TEXT.NOTIFICATIONS,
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

    const filteredRestaurants = useMemo(() => {
        const normalizedQuery = debouncedSearchQuery.trim().toLowerCase();

        return roleVisibleRestaurants.filter(
            (restaurant) =>
                (!normalizedQuery ||
                    restaurant.name.toLowerCase().includes(normalizedQuery)) &&
                matchesDietaryFilter(restaurant.dietaryType, dietaryFilter),
        );
    }, [roleVisibleRestaurants, debouncedSearchQuery, dietaryFilter]);

    const handleResetFilters = () => {
        setSearchQuery('');
        setDietaryFilter('all');
    };

    return (
        <>
            <DiscoveryPage
                toolbar={
                    <SearchFilterBar<DietaryFilterOption>
                        searchQuery={searchQuery}
                        onSearchChange={setSearchQuery}
                        onClearSearch={() => setSearchQuery('')}
                        filterOptions={DIETARY_FILTER_OPTIONS}
                        activeFilter={dietaryFilter}
                        onFilterChange={setDietaryFilter}
                        searchPlaceholder={DISCOVERY_TEXT.SEARCH_PLACEHOLDER}
                        searchAriaLabel={DISCOVERY_TEXT.SEARCH_ARIA_LABEL}
                        clearSearchAriaLabel={
                            DISCOVERY_TEXT.CLEAR_SEARCH_ARIA_LABEL
                        }
                        filterAriaLabel={
                            DISCOVERY_TEXT.DIETARY_FILTER_ARIA_LABEL
                        }
                        action={
                            isOwner ? (
                                <Button
                                    variant="contained"
                                    startIcon={<AddIcon />}
                                    onClick={crud.handleOpenCreateDialog}
                                >
                                    {DISCOVERY_TEXT.ADD_RESTAURANT_LABEL}
                                </Button>
                            ) : undefined
                        }
                    />
                }
                hasItems={roleVisibleRestaurants.length > 0}
                hasMatchingItems={filteredRestaurants.length > 0}
                emptyState={{
                    title: isOwner
                        ? DISCOVERY_TEXT.OWNER_EMPTY_TITLE
                        : DISCOVERY_TEXT.CUSTOMER_EMPTY_TITLE,
                    description: isOwner
                        ? DISCOVERY_TEXT.OWNER_EMPTY_DESCRIPTION
                        : DISCOVERY_TEXT.CUSTOMER_EMPTY_DESCRIPTION,
                    actionLabel: isOwner
                        ? DISCOVERY_TEXT.ADD_RESTAURANT_LABEL
                        : undefined,
                    onAction: isOwner ? crud.handleOpenCreateDialog : undefined,
                }}
                noResultsState={{
                    title: DISCOVERY_TEXT.NO_RESULTS_TITLE,
                    description: DISCOVERY_TEXT.NO_RESULTS_DESCRIPTION,
                    actionLabel: DISCOVERY_TEXT.RESET_FILTERS_LABEL,
                    onAction: handleResetFilters,
                }}
            >
                {filteredRestaurants.map((restaurant) => (
                    <RestaurantCard
                        key={restaurant.id}
                        name={restaurant.name}
                        cuisines={restaurant.cuisines}
                        rating={restaurant.rating}
                        deliveryTimeLabel={restaurant.deliveryTimeLabel}
                        dietaryType={restaurant.dietaryType}
                        imageUrl={restaurant.imageUrl}
                        isOpen={restaurant.isOpen}
                        detailsPath={ROUTES.RESTAURANT_DETAILS(restaurant.id)}
                        onEdit={
                            isOwner
                                ? () => crud.handleOpenEditDialog(restaurant)
                                : undefined
                        }
                        onDelete={
                            isOwner
                                ? () => crud.requestDeleteRestaurant(restaurant)
                                : undefined
                        }
                    />
                ))}
            </DiscoveryPage>

            <RestaurantFormDialog
                isOpen={crud.formDialogOpen}
                mode={crud.formMode}
                control={crud.control}
                isSubmitting={crud.isSubmitting}
                onClose={crud.handleCloseFormDialog}
                onSubmit={crud.handleFormSubmit}
            />

            <ConfirmDialog
                isOpen={Boolean(crud.restaurantPendingDelete)}
                title={DISCOVERY_TEXT.DELETE_DIALOG.TITLE}
                message={
                    crud.restaurantPendingDelete
                        ? DISCOVERY_TEXT.DELETE_DIALOG.MESSAGE(
                              crud.restaurantPendingDelete.name,
                          )
                        : ''
                }
                confirmLabel={DISCOVERY_TEXT.DELETE_DIALOG.CONFIRM_LABEL}
                cancelLabel={DISCOVERY_TEXT.DELETE_DIALOG.CANCEL_LABEL}
                isDestructive
                handleConfirm={crud.handleConfirmDelete}
                handleCancel={crud.handleCancelDelete}
            />
        </>
    );
};
