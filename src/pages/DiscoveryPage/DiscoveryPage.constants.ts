import type { FilterOption } from '@components';

export type DietaryFilterOption = 'all' | 'veg' | 'non-veg';

export const DIETARY_FILTER_OPTIONS: ReadonlyArray<
    FilterOption<DietaryFilterOption>
> = [
    { value: 'all', label: 'All' },
    { value: 'veg', label: 'Veg', tone: 'accent' },
    { value: 'non-veg', label: 'Non-Veg' },
];

export const SEARCH_DEBOUNCE_MS = 300;
export const DEFAULT_RESTAURANT_RATING = 4.5;

export const DISCOVERY_TEXT = {
    SEARCH_PLACEHOLDER: 'Search restaurants by name...',
    SEARCH_ARIA_LABEL: 'Search restaurants by name',
    CLEAR_SEARCH_ARIA_LABEL: 'Clear restaurant search',
    DIETARY_FILTER_ARIA_LABEL: 'Filter restaurants by dietary preference',
    ADD_RESTAURANT_LABEL: 'Add New Restaurant',
    CUSTOMER_EMPTY_TITLE: 'No restaurants available',
    CUSTOMER_EMPTY_DESCRIPTION: 'Check back soon for restaurants near you.',
    OWNER_EMPTY_TITLE: 'No restaurants added yet',
    OWNER_EMPTY_DESCRIPTION:
        'Add your first restaurant to start managing your menu and orders.',
    NO_RESULTS_TITLE: 'No restaurants match your filters',
    NO_RESULTS_DESCRIPTION:
        'Try another restaurant name or reset the dietary filter.',
    RESET_FILTERS_LABEL: 'Reset filters',
    DELETE_DIALOG: {
        TITLE: 'Delete Restaurant',
        MESSAGE: (name: string) =>
            `Are you sure you want to delete "${name}"? This will also remove its menu items.`,
        CONFIRM_LABEL: 'Delete',
        CANCEL_LABEL: 'Cancel',
    },
    NOTIFICATIONS: {
        CREATE_SUCCESS: (name: string) =>
            `"${name}" added to your restaurants.`,
        UPDATE_SUCCESS: (name: string) => `"${name}" updated successfully.`,
        DELETE_SUCCESS: (name: string) => `"${name}" deleted successfully.`,
    },
} as const;
