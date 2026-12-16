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
    onSearchChange: (value: string) => void;
    onClearSearch: () => void;
    searchPlaceholder?: string;
    searchAriaLabel?: string;
    clearSearchAriaLabel?: string;
    emptyTitle?: string;
    emptyDescription?: string;
    noResultsTitle?: string;
    noResultsDescription?: string;
    clearSearchLabel?: string;
};
