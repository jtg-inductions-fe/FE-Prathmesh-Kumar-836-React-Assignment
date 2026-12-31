import type {
    DailyStoreHours,
    DayOfWeek,
    DietaryType,
    MenuCategory,
} from './restaurants.types';

export const RESTAURANT = {
    NAME: {
        MIN_LEN: 2,
        MAX_LEN: 80,
    },
    ADDRESS: {
        MIN_LEN: 5,
        MAX_LEN: 160,
    },
    DELIVERY_TIME: {
        MIN_LEN: 0,
        MAX_LEN: 30,
    },
    CUISINE: {
        MIN_LEN: 1,
        MAX_LEN: 40,
    },
    MENU: {
        ITEM_DESC: {
            MIN_LEN: 5,
            MAX_LEN: 240,
        },
        ITEM_STOCK: { MAX_LEN: 10000 },
        ITEM_PRICE: { MAX_LEN: 10000 },
    },
};

export const DIETARY_TYPES = [
    'veg',
    'non-veg',
    'both',
] as const satisfies readonly DietaryType[];

export const MENU_CATEGORIES = [
    'Starters',
    'Main Course',
    'Beverages',
    'Desserts',
] as const satisfies readonly MenuCategory[];

export const DAYS_OF_WEEK = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
] as const satisfies readonly DayOfWeek[];

export const DEFAULT_STORE_HOURS: DailyStoreHours[] = [
    { day: 'Monday', openTime: '10:00', closeTime: '23:00', isClosed: false },
    { day: 'Tuesday', openTime: '10:00', closeTime: '23:00', isClosed: false },
    {
        day: 'Wednesday',
        openTime: '10:00',
        closeTime: '23:00',
        isClosed: false,
    },
    { day: 'Thursday', openTime: '10:00', closeTime: '23:00', isClosed: false },
    { day: 'Friday', openTime: '10:00', closeTime: '23:30', isClosed: false },
    { day: 'Saturday', openTime: '10:00', closeTime: '23:30', isClosed: false },
    { day: 'Sunday', openTime: '10:00', closeTime: '23:00', isClosed: false },
];

export const RESTAURANT_VALIDATION_MESSAGES = {
    NAME: {
        REQ: 'Restaurant name is required',
        MIN: `Restaurant name must be at least ${RESTAURANT.NAME.MIN_LEN} characters`,
        MAX: `Restaurant name must be at most ${RESTAURANT.NAME.MAX_LEN} characters`,
    },
    CUISINE: {
        REQ: 'Enter at least one cuisine (comma-separated)',
        MAX: `Each cuisine must be at most ${RESTAURANT.CUISINE.MAX_LEN} characters`,
    },
    ADDRESS: {
        REQ: 'Address is required',
        MIN: `Address must be at least ${RESTAURANT.ADDRESS.MIN_LEN} characters`,
        MAX: `Address must be at most ${RESTAURANT.ADDRESS.MAX_LEN} characters`,
    },
    DELIVERY_TIME: {
        REQ: 'Delivery time estimate is required',
        MAX: `Delivery time must be at most ${RESTAURANT.DELIVERY_TIME.MAX_LEN} characters`,
    },
    IMG_URL: {
        REQ: 'Image URL is required',
        INVALID: 'Enter a valid http or https image URL',
    },
} as const;

export const MENU_ITEM_VALIDATION_MESSAGES = {
    NAME: {
        REQ: 'Dish name is required',
        MIN: `Dish name must be at least ${RESTAURANT.NAME.MIN_LEN} characters`,
        MAX: `Dish name must be at most ${RESTAURANT.NAME.MAX_LEN} characters`,
    },
    DESC: {
        REQ: 'Description is required',
        MIN: `Description must be at least ${RESTAURANT.MENU.ITEM_DESC.MIN_LEN} characters`,
        MAX: `Description must be at most ${RESTAURANT.MENU.ITEM_DESC.MAX_LEN} characters`,
    },
    PRICE: {
        REQ: 'Price is required',
        INVALID: `Price must be a number greater than 0 and at most ${RESTAURANT.MENU.ITEM_PRICE.MAX_LEN}`,
    },
    STOCK: {
        REQ: 'Stock quantity is required',
        INVALID: `Stock must be a whole number between 0 and ${RESTAURANT.MENU.ITEM_STOCK.MAX_LEN}`,
    },
    IMG_URL: {
        REQ: 'Image URL is required',
        INVALID: 'Enter a valid http or https image URL',
    },
} as const;

export const STORE_HOURS_VALIDATION_MESSAGES = {
    TIME_FORMAT: 'Enter time in HH:MM format',
    CLOSE_AFTER_OPEN: 'Closing time must be after opening time',
} as const;
