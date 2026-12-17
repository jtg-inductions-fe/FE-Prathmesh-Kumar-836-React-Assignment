import { useMemo, useState } from 'react';

import { DiscoveryPage, type DiscoveryRestaurantItem } from '@components';
import { ROUTES } from '@constants';
import { useAppSelector } from '@store';
import { useDebouncedValue } from '@utils';

import { DISCOVERY_TEXT, SEARCH_DEBOUNCE_MS } from './DiscoveryPage.constants';

/**
 * Smart restaurant discovery container managing controlled search state, debounced filtering, and store hydration.
 */
export const DiscoveryPageContainer = () => {
    const restaurants = useAppSelector(
        (state) => state.restaurants.restaurants,
    );
    const [searchQuery, setSearchQuery] = useState('');
    const debouncedSearchQuery = useDebouncedValue(
        searchQuery,
        SEARCH_DEBOUNCE_MS,
    );

    const filteredRestaurants = useMemo<DiscoveryRestaurantItem[]>(() => {
        const normalizedQuery = debouncedSearchQuery.trim().toLowerCase();

        return restaurants
            .filter((restaurant) =>
                normalizedQuery
                    ? restaurant.name.toLowerCase().includes(normalizedQuery)
                    : true,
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
            }));
    }, [restaurants, debouncedSearchQuery]);

    const handleClearSearch = () => {
        setSearchQuery('');
    };

    return (
        <DiscoveryPage
            restaurants={filteredRestaurants}
            hasAnyRestaurants={restaurants.length > 0}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onClearSearch={handleClearSearch}
            searchPlaceholder={DISCOVERY_TEXT.SEARCH_PLACEHOLDER}
            searchAriaLabel={DISCOVERY_TEXT.SEARCH_ARIA_LABEL}
            clearSearchAriaLabel={DISCOVERY_TEXT.CLEAR_SEARCH_ARIA_LABEL}
            emptyTitle={DISCOVERY_TEXT.EMPTY_TITLE}
            emptyDescription={DISCOVERY_TEXT.EMPTY_DESCRIPTION}
            noResultsTitle={DISCOVERY_TEXT.NO_RESULTS_TITLE}
            noResultsDescription={DISCOVERY_TEXT.NO_RESULTS_DESCRIPTION}
            clearSearchLabel={DISCOVERY_TEXT.CLEAR_SEARCH_LABEL}
        />
    );
};
