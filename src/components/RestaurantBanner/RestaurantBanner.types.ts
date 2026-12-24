import type { ReactNode } from 'react';

import type { DietaryEmblemType } from '../DietaryEmblem';

export type RestaurantBannerProps = {
    name: string;
    address: string;
    rating: number;
    dietaryType: DietaryEmblemType;
    imageUrl: string;
    hoursSummary: string;
    cuisines?: string[];
    deliveryTimeLabel?: string;
    actions?: ReactNode;
};
