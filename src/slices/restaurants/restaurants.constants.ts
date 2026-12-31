import type { DailyStoreHours, DietaryType } from './restaurants.types';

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
} as const;

export const DIETARY_TYPES = [
    'veg',
    'non-veg',
    'both',
] as const satisfies readonly DietaryType[];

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
