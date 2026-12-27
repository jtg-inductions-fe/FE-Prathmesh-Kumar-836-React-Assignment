import SearchOffOutlinedIcon from '@mui/icons-material/SearchOffOutlined';

import { DISCOVERY_PAGE_DEFAULTS } from './DiscoveryPage.constants';
import { StyledDiscoveryRoot, StyledItemsGrid } from './DiscoveryPage.styles';
import type { DiscoveryPageProps } from './DiscoveryPage.types';
import { EmptyState } from '../EmptyState';

/**
 * Reusable catalog discovery layout shell composing a toolbar slot, responsive grid, and empty/no-results states.
 */
export const DiscoveryPage = ({
    toolbar,
    hasItems,
    hasMatchingItems,
    emptyState,
    noResultsState,
    children,
}: DiscoveryPageProps) => {
    const renderContent = () => {
        if (!hasItems) {
            return (
                <EmptyState
                    title={
                        emptyState?.title ?? DISCOVERY_PAGE_DEFAULTS.EMPTY_TITLE
                    }
                    description={
                        emptyState?.description ??
                        DISCOVERY_PAGE_DEFAULTS.EMPTY_DESCRIPTION
                    }
                    actionLabel={emptyState?.actionLabel}
                    handleAction={emptyState?.onAction}
                />
            );
        }

        if (!hasMatchingItems) {
            return (
                <EmptyState
                    title={
                        noResultsState?.title ??
                        DISCOVERY_PAGE_DEFAULTS.NO_RESULTS_TITLE
                    }
                    description={
                        noResultsState?.description ??
                        DISCOVERY_PAGE_DEFAULTS.NO_RESULTS_DESCRIPTION
                    }
                    icon={<SearchOffOutlinedIcon fontSize="medium" />}
                    actionLabel={
                        noResultsState?.actionLabel ??
                        DISCOVERY_PAGE_DEFAULTS.RESET_FILTERS_LABEL
                    }
                    handleAction={noResultsState?.onAction}
                />
            );
        }

        return <StyledItemsGrid>{children}</StyledItemsGrid>;
    };

    return (
        <StyledDiscoveryRoot>
            {toolbar}
            {renderContent()}
        </StyledDiscoveryRoot>
    );
};
