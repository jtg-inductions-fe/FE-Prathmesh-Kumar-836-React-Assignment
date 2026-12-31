import type { ReactNode } from 'react';

import type { MenuItemCardProps } from '../MenuItemCard';
import type { RestaurantBannerProps } from '../RestaurantBanner';

export type RestaurantDetailsMenuItem = MenuItemCardProps & {
    id: string;
};

export type RestaurantDetailsPageProps = {
    restaurant: Omit<RestaurantBannerProps, 'actions'> | null;
    bannerActions?: ReactNode;
    categories: readonly string[];
    activeCategory: string;
    onCategoryChange: (category: string) => void;
    menuItems: RestaurantDetailsMenuItem[];
    backPath: string;
    onBackClick?: () => void;
    cartItemCount?: number;
    cartPath?: string;
    backLabel?: string;
    menuTabsAriaLabel?: string;
    notFoundTitle?: string;
    notFoundDescription?: string;
    emptyCategoryTitle?: string;
    emptyCategoryDescription?: string;
};
