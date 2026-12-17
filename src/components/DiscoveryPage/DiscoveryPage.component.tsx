import type { ChangeEvent, MouseEvent } from 'react';

import CloseIcon from '@mui/icons-material/Close';
import SearchIcon from '@mui/icons-material/Search';
import SearchOffOutlinedIcon from '@mui/icons-material/SearchOffOutlined';
import { IconButton, InputAdornment } from '@mui/material';

import {
    DIETARY_FILTER_OPTIONS,
    type DietaryFilterOption,
    DISCOVERY_PAGE_DEFAULTS,
} from './DiscoveryPage.constants';
import {
    StyledDietaryToggleButton,
    StyledDietaryToggleGroup,
    StyledDiscoveryFilters,
    StyledDiscoveryRoot,
    StyledDiscoveryToolbar,
    StyledRestaurantGrid,
    StyledSearchField,
    StyledToolbarAction,
} from './DiscoveryPage.styles';
import type { DiscoveryPageProps } from './DiscoveryPage.types';
import { EmptyState } from '../EmptyState';
import { RestaurantCard } from '../RestaurantCard';

/**
 * Shared restaurant discovery page displaying search, dietary filter, optional action slot, and responsive card grid.
 */
export const DiscoveryPage = ({
    restaurants,
    hasAnyRestaurants,
    searchQuery,
    dietaryFilter,
    onSearchChange,
    onClearSearch,
    onDietaryFilterChange,
    onResetFilters,
    toolbarAction,
    emptyActionLabel,
    onEmptyAction,
    searchPlaceholder = DISCOVERY_PAGE_DEFAULTS.SEARCH_PLACEHOLDER,
    searchAriaLabel = DISCOVERY_PAGE_DEFAULTS.SEARCH_ARIA_LABEL,
    clearSearchAriaLabel = DISCOVERY_PAGE_DEFAULTS.CLEAR_SEARCH_ARIA_LABEL,
    dietaryFilterAriaLabel = DISCOVERY_PAGE_DEFAULTS.DIETARY_FILTER_ARIA_LABEL,
    emptyTitle = DISCOVERY_PAGE_DEFAULTS.EMPTY_TITLE,
    emptyDescription = DISCOVERY_PAGE_DEFAULTS.EMPTY_DESCRIPTION,
    noResultsTitle = DISCOVERY_PAGE_DEFAULTS.NO_RESULTS_TITLE,
    noResultsDescription = DISCOVERY_PAGE_DEFAULTS.NO_RESULTS_DESCRIPTION,
    resetFiltersLabel = DISCOVERY_PAGE_DEFAULTS.RESET_FILTERS_LABEL,
}: DiscoveryPageProps) => {
    const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
        onSearchChange(event.target.value);
    };

    const handleDietaryChange = (
        _event: MouseEvent<HTMLElement>,
        nextValue: DietaryFilterOption | null,
    ) => {
        if (nextValue) {
            onDietaryFilterChange(nextValue);
        }
    };

    const renderContent = () => {
        if (!hasAnyRestaurants) {
            return (
                <EmptyState
                    title={emptyTitle}
                    description={emptyDescription}
                    actionLabel={emptyActionLabel}
                    handleAction={onEmptyAction}
                />
            );
        }

        if (restaurants.length === 0) {
            return (
                <EmptyState
                    title={noResultsTitle}
                    description={noResultsDescription}
                    icon={<SearchOffOutlinedIcon fontSize="medium" />}
                    actionLabel={resetFiltersLabel}
                    handleAction={onResetFilters}
                />
            );
        }

        return (
            <StyledRestaurantGrid>
                {restaurants.map(({ id, ...restaurantProps }) => (
                    <RestaurantCard key={id} {...restaurantProps} />
                ))}
            </StyledRestaurantGrid>
        );
    };

    return (
        <StyledDiscoveryRoot>
            <StyledDiscoveryToolbar>
                <StyledDiscoveryFilters>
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

                    <StyledDietaryToggleGroup
                        exclusive
                        value={dietaryFilter}
                        onChange={handleDietaryChange}
                        aria-label={dietaryFilterAriaLabel}
                    >
                        {DIETARY_FILTER_OPTIONS.map((option) => (
                            <StyledDietaryToggleButton
                                key={option.value}
                                value={option.value}
                                filterTone={
                                    option.value === 'veg' ? 'veg' : 'default'
                                }
                            >
                                {option.label}
                            </StyledDietaryToggleButton>
                        ))}
                    </StyledDietaryToggleGroup>
                </StyledDiscoveryFilters>

                {toolbarAction && (
                    <StyledToolbarAction>{toolbarAction}</StyledToolbarAction>
                )}
            </StyledDiscoveryToolbar>

            {renderContent()}
        </StyledDiscoveryRoot>
    );
};
