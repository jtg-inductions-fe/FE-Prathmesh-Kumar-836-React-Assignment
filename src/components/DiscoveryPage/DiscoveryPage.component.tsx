import type { ChangeEvent } from 'react';

import CloseIcon from '@mui/icons-material/Close';
import SearchIcon from '@mui/icons-material/Search';
import SearchOffOutlinedIcon from '@mui/icons-material/SearchOffOutlined';
import { IconButton, InputAdornment } from '@mui/material';

import { DISCOVERY_PAGE_DEFAULTS } from './DiscoveryPage.constants';
import {
    StyledDiscoveryRoot,
    StyledDiscoveryToolbar,
    StyledRestaurantGrid,
    StyledSearchField,
} from './DiscoveryPage.styles';
import type { DiscoveryPageProps } from './DiscoveryPage.types';
import { EmptyState } from '../EmptyState';
import { RestaurantCard } from '../RestaurantCard';

/**
 * Shared restaurant discovery page displaying controlled search input and a responsive card grid.
 */
export const DiscoveryPage = ({
    restaurants,
    hasAnyRestaurants,
    searchQuery,
    onSearchChange,
    onClearSearch,
    searchPlaceholder = DISCOVERY_PAGE_DEFAULTS.SEARCH_PLACEHOLDER,
    searchAriaLabel = DISCOVERY_PAGE_DEFAULTS.SEARCH_ARIA_LABEL,
    clearSearchAriaLabel = DISCOVERY_PAGE_DEFAULTS.CLEAR_SEARCH_ARIA_LABEL,
    emptyTitle = DISCOVERY_PAGE_DEFAULTS.EMPTY_TITLE,
    emptyDescription = DISCOVERY_PAGE_DEFAULTS.EMPTY_DESCRIPTION,
    noResultsTitle = DISCOVERY_PAGE_DEFAULTS.NO_RESULTS_TITLE,
    noResultsDescription = DISCOVERY_PAGE_DEFAULTS.NO_RESULTS_DESCRIPTION,
    clearSearchLabel = DISCOVERY_PAGE_DEFAULTS.CLEAR_SEARCH_LABEL,
}: DiscoveryPageProps) => {
    const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
        onSearchChange(event.target.value);
    };

    const renderContent = () => {
        if (!hasAnyRestaurants) {
            return (
                <EmptyState title={emptyTitle} description={emptyDescription} />
            );
        }

        if (restaurants.length === 0) {
            return (
                <EmptyState
                    title={noResultsTitle}
                    description={noResultsDescription}
                    icon={<SearchOffOutlinedIcon fontSize="medium" />}
                    actionLabel={clearSearchLabel}
                    handleAction={onClearSearch}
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
            </StyledDiscoveryToolbar>

            {renderContent()}
        </StyledDiscoveryRoot>
    );
};
