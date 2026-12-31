import type { ReactNode } from 'react';

export type FilterOptionTone = 'default' | 'accent';

export type FilterOption<TFilter extends string = string> = {
    value: TFilter;
    label: string;
    tone?: FilterOptionTone;
};

export type SearchFilterBarProps<TFilter extends string = string> = {
    searchQuery: string;
    onSearchChange: (value: string) => void;
    onClearSearch: () => void;
    filterOptions?: ReadonlyArray<FilterOption<TFilter>>;
    activeFilter?: TFilter;
    onFilterChange?: (value: TFilter) => void;
    action?: ReactNode;
    searchPlaceholder?: string;
    searchAriaLabel?: string;
    clearSearchAriaLabel?: string;
    filterAriaLabel?: string;
};
