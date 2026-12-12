import type { MenuItem } from './menuItem.model';

export type DietaryType = 'veg' | 'non-veg' | 'both';

export type DayOfWeek =
    | 'Monday'
    | 'Tuesday'
    | 'Wednesday'
    | 'Thursday'
    | 'Friday'
    | 'Saturday'
    | 'Sunday';

export interface DailyStoreHours {
    day: DayOfWeek;
    openTime: string;
    closeTime: string;
    isClosed: boolean;
}

export interface Restaurant {
    id: string;
    ownerId: string;
    name: string;
    cuisines: string[];
    address: string;
    rating: number;
    deliveryTimeLabel: string;
    dietaryType: DietaryType;
    imageUrl: string;
    isOpen: boolean;
    storeHours: DailyStoreHours[];
    createdAt: string;
}

export interface RestaurantsSliceState {
    restaurants: Restaurant[];
    menuItems: MenuItem[];
}

export interface UpdateStoreHoursPayload {
    restaurantId: string;
    storeHours: DailyStoreHours[];
}

export interface UpdateMenuItemStockPayload {
    menuItemId: string;
    stock: number;
}

export interface DecrementMenuItemStockPayload {
    menuItemId: string;
    quantity: number;
}
