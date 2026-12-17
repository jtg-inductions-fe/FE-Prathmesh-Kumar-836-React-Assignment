import type { ReactNode } from 'react';

import type { DietaryFilterOption } from './DiscoveryPage.constants';
import type { RestaurantCardProps } from '../RestaurantCard';

export type DiscoveryRestaurantItem = Omit<
    RestaurantCardProps,
    'openLabel' | 'closedLabel'
> & {
    id: string;
};

export type DiscoveryPageProps = {
    restaurants: DiscoveryRestaurantItem[];
    hasAnyRestaurants: boolean;
    searchQuery: string;
    dietaryFilter: DietaryFilterOption;
    onSearchChange: (value: string) => void;
    onClearSearch: () => void;
    onDietaryFilterChange: (value: DietaryFilterOption) => void;
    onResetFilters: () => void;
    toolbarAction?: ReactNode;
    emptyActionLabel?: string;
    onEmptyAction?: () => void;
    searchPlaceholder?: string;
    searchAriaLabel?: string;
    clearSearchAriaLabel?: string;
    dietaryFilterAriaLabel?: string;
    emptyTitle?: string;
    emptyDescription?: string;
    noResultsTitle?: string;
    noResultsDescription?: string;
    resetFiltersLabel?: string;
};
