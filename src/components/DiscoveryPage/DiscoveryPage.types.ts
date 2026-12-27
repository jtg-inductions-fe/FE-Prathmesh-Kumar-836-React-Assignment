import type { ReactNode } from 'react';

export type DiscoveryEmptyConfig = {
    title: string;
    description?: string;
    actionLabel?: string;
    onAction?: () => void;
};

export type DiscoveryPageProps = {
    toolbar?: ReactNode;
    hasItems: boolean;
    hasMatchingItems: boolean;
    emptyState?: DiscoveryEmptyConfig;
    noResultsState?: DiscoveryEmptyConfig;
    children?: ReactNode;
};
