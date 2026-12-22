export type DietaryType = 'veg' | 'non-veg' | 'both';

export type DayOfWeek =
    | 'Monday'
    | 'Tuesday'
    | 'Wednesday'
    | 'Thursday'
    | 'Friday'
    | 'Saturday'
    | 'Sunday';

export type DailyStoreHours = {
    day: DayOfWeek;
    openTime: string;
    closeTime: string;
    isClosed: boolean;
};

export type Restaurant = {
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
};

export type MenuCategory =
    | 'Starters'
    | 'Main Course'
    | 'Beverages'
    | 'Desserts';

export type MenuItem = {
    id: string;
    restaurantId: string;
    name: string;
    description: string;
    category: MenuCategory;
    price: number;
    stock: number;
    isVeg: boolean;
    imageUrl: string;
    createdAt: string;
};

export type RestaurantsSliceState = {
    restaurants: Restaurant[];
    menuItems: MenuItem[];
};
