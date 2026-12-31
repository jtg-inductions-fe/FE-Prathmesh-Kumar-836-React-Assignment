import type { ChangeEvent, MouseEvent } from 'react';

import CloseIcon from '@mui/icons-material/Close';
import SearchIcon from '@mui/icons-material/Search';
import { IconButton, InputAdornment } from '@mui/material';

import { SEARCH_FILTER_BAR_DEFAULTS } from './SearchFilterBar.constants';
import {
    StyledFilterToggleButton,
    StyledFilterToggleGroup,
    StyledSearchField,
    StyledSearchFilterBarRoot,
    StyledSearchFilterControls,
    StyledToolbarAction,
} from './SearchFilterBar.styles';
import type { SearchFilterBarProps } from './SearchFilterBar.types';

/**
 * Sticky, domain-agnostic search input, optional segmented filter pills, and trailing action slot.
 */
export const SearchFilterBar = <TFilter extends string = string>({
    searchQuery,
    onSearchChange,
    onClearSearch,
    filterOptions,
    activeFilter,
    onFilterChange,
    action,
    searchPlaceholder = SEARCH_FILTER_BAR_DEFAULTS.SEARCH_PLACEHOLDER,
    searchAriaLabel = SEARCH_FILTER_BAR_DEFAULTS.SEARCH_ARIA_LABEL,
    clearSearchAriaLabel = SEARCH_FILTER_BAR_DEFAULTS.CLEAR_SEARCH_ARIA_LABEL,
    filterAriaLabel = SEARCH_FILTER_BAR_DEFAULTS.FILTER_ARIA_LABEL,
}: SearchFilterBarProps<TFilter>) => {
    const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
        onSearchChange(event.target.value);
    };

    const handleFilterToggle = (
        _event: MouseEvent<HTMLElement>,
        nextValue: TFilter | null,
    ) => {
        if (nextValue && onFilterChange) {
            onFilterChange(nextValue);
        }
    };

    const hasFilters = Boolean(
        filterOptions && filterOptions.length > 0 && onFilterChange,
    );

    return (
        <StyledSearchFilterBarRoot>
            <StyledSearchFilterControls>
                <StyledSearchField
                    size="small"
                    value={searchQuery}
                    onChange={handleInputChange}
                    placeholder={searchPlaceholder}
                    slotProps={{
                        htmlInput: {
                            'aria-label': searchAriaLabel,
                        },
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon fontSize="small" />
                                </InputAdornment>
                            ),
                            endAdornment: searchQuery ? (
                                <InputAdornment position="end">
                                    <IconButton
                                        size="small"
                                        aria-label={clearSearchAriaLabel}
                                        onClick={onClearSearch}
                                    >
                                        <CloseIcon fontSize="small" />
                                    </IconButton>
                                </InputAdornment>
                            ) : undefined,
                        },
                    }}
                />

                {hasFilters && filterOptions && (
                    <StyledFilterToggleGroup
                        exclusive
                        value={activeFilter}
                        onChange={handleFilterToggle}
                        aria-label={filterAriaLabel}
                    >
                        {filterOptions.map((option) => (
                            <StyledFilterToggleButton
                                key={option.value}
                                value={option.value}
                                filterTone={option.tone ?? 'default'}
                            >
                                {option.label}
                            </StyledFilterToggleButton>
                        ))}
                    </StyledFilterToggleGroup>
                )}
            </StyledSearchFilterControls>

            {action && <StyledToolbarAction>{action}</StyledToolbarAction>}
        </StyledSearchFilterBarRoot>
    );
};
