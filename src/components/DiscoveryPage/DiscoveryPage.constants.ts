export type DietaryFilterOption = 'all' | 'veg' | 'non-veg';

export const DIETARY_FILTER_OPTIONS: ReadonlyArray<{
    value: DietaryFilterOption;
    label: string;
}> = [
    { value: 'all', label: 'All' },
    { value: 'veg', label: 'Veg' },
    { value: 'non-veg', label: 'Non-Veg' },
];

export const DISCOVERY_PAGE_DEFAULTS = {
    SEARCH_PLACEHOLDER: 'Search restaurants by name...',
    SEARCH_ARIA_LABEL: 'Search restaurants by name',
    CLEAR_SEARCH_ARIA_LABEL: 'Clear restaurant search',
    DIETARY_FILTER_ARIA_LABEL: 'Filter restaurants by dietary preference',
    EMPTY_TITLE: 'No restaurants available',
    EMPTY_DESCRIPTION: 'Check back soon for restaurants near you.',
    NO_RESULTS_TITLE: 'No matching restaurants',
    NO_RESULTS_DESCRIPTION:
        'Try searching with a different name or dietary filter.',
    RESET_FILTERS_LABEL: 'Reset filters',
} as const;
