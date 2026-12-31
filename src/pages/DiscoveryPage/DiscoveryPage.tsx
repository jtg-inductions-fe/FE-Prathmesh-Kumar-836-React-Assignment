import { useMemo, useState } from 'react';

import AddIcon from '@mui/icons-material/Add';
import SearchOffOutlinedIcon from '@mui/icons-material/SearchOffOutlined';
import { Button, Stack } from '@mui/material';

import {
    ConfirmDialog,
    EmptyState,
    RestaurantCard,
    SearchFilterBar,
} from '@components';
import { ROUTES } from '@constants';
import { RestaurantFormDialogContainer } from '@containers';
import { useAppSelector, useDebouncedValue, useRestaurantCrud } from '@hooks';
import { useGetRestaurantsQuery } from '@services';
import type { DietaryType } from '@slices';
import { mergeRecordsById } from '@utils';

import {
    DEFAULT_RESTAURANT_RATING,
    DIETARY_FILTER_OPTIONS,
    type DietaryFilterOption,
    DISCOVERY_TEXT,
    SEARCH_DEBOUNCE_MS,
} from './DiscoveryPage.constants';
import { StyledItemsGrid } from './DiscoveryPage.styles';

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
 * Restaurant discovery route page handling search, dietary filtering, role visibility, and owner CRUD dialogs.
 */
export const DiscoveryPage = () => {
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

    const renderContent = () => {
        if (roleVisibleRestaurants.length === 0) {
            return (
                <EmptyState
                    title={
                        isOwner
                            ? DISCOVERY_TEXT.OWNER_EMPTY_TITLE
                            : DISCOVERY_TEXT.CUSTOMER_EMPTY_TITLE
                    }
                    description={
                        isOwner
                            ? DISCOVERY_TEXT.OWNER_EMPTY_DESCRIPTION
                            : DISCOVERY_TEXT.CUSTOMER_EMPTY_DESCRIPTION
                    }
                    actionLabel={
                        isOwner
                            ? DISCOVERY_TEXT.ADD_RESTAURANT_LABEL
                            : undefined
                    }
                    handleAction={
                        isOwner ? crud.handleOpenCreateDialog : undefined
                    }
                />
            );
        }

        if (filteredRestaurants.length === 0) {
            return (
                <EmptyState
                    title={DISCOVERY_TEXT.NO_RESULTS_TITLE}
                    description={DISCOVERY_TEXT.NO_RESULTS_DESCRIPTION}
                    icon={<SearchOffOutlinedIcon fontSize="medium" />}
                    actionLabel={DISCOVERY_TEXT.RESET_FILTERS_LABEL}
                    handleAction={handleResetFilters}
                />
            );
        }

        return (
            <StyledItemsGrid>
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
            </StyledItemsGrid>
        );
    };

    return (
        <>
            <Stack spacing={{ xs: 4, md: 6 }}>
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
                    filterAriaLabel={DISCOVERY_TEXT.DIETARY_FILTER_ARIA_LABEL}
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

                {renderContent()}
            </Stack>

            <RestaurantFormDialogContainer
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
