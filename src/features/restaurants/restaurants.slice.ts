import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { STORAGE_KEYS } from '@constants';
import { isFiniteNumber, isRecord, loadFromStorage } from '@utils';

import { DEFAULT_RESTAURANTS } from './restaurants.constants';
import type {
    DailyStoreHours,
    DayOfWeek,
    DietaryType,
    MenuCategory,
    MenuItem,
    Restaurant,
    RestaurantsSliceState,
} from './restaurants.types';

const VALID_DIETARY_TYPES = new Set<string>([
    'veg',
    'non-veg',
    'both',
] satisfies DietaryType[]);

const VALID_DAYS_OF_WEEK = new Set<string>([
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
] satisfies DayOfWeek[]);

const VALID_MENU_CATEGORIES = new Set<string>([
    'Starters',
    'Main Course',
    'Beverages',
    'Desserts',
] satisfies MenuCategory[]);

const isValidDietaryType = (value: unknown): value is DietaryType =>
    typeof value === 'string' && VALID_DIETARY_TYPES.has(value);

const isValidDailyStoreHours = (value: unknown): value is DailyStoreHours =>
    isRecord(value) &&
    typeof value.day === 'string' &&
    VALID_DAYS_OF_WEEK.has(value.day) &&
    typeof value.openTime === 'string' &&
    typeof value.closeTime === 'string' &&
    typeof value.isClosed === 'boolean';

const isValidMenuCategory = (value: unknown): value is MenuCategory =>
    typeof value === 'string' && VALID_MENU_CATEGORIES.has(value);

const isValidRestaurantList = (value: unknown): value is Restaurant[] =>
    Array.isArray(value) &&
    value.every(
        (restaurant) =>
            isRecord(restaurant) &&
            typeof restaurant.id === 'string' &&
            typeof restaurant.ownerId === 'string' &&
            typeof restaurant.name === 'string' &&
            Array.isArray(restaurant.cuisines) &&
            restaurant.cuisines.every(
                (cuisine) => typeof cuisine === 'string',
            ) &&
            typeof restaurant.address === 'string' &&
            isFiniteNumber(restaurant.rating) &&
            typeof restaurant.deliveryTimeLabel === 'string' &&
            isValidDietaryType(restaurant.dietaryType) &&
            typeof restaurant.imageUrl === 'string' &&
            typeof restaurant.isOpen === 'boolean' &&
            Array.isArray(restaurant.storeHours) &&
            restaurant.storeHours.every(isValidDailyStoreHours) &&
            typeof restaurant.createdAt === 'string',
    );

const isValidMenuItemList = (value: unknown): value is MenuItem[] =>
    Array.isArray(value) &&
    value.every(
        (item) =>
            isRecord(item) &&
            typeof item.id === 'string' &&
            typeof item.restaurantId === 'string' &&
            typeof item.name === 'string' &&
            typeof item.description === 'string' &&
            isValidMenuCategory(item.category) &&
            isFiniteNumber(item.price) &&
            isFiniteNumber(item.stock) &&
            typeof item.isVeg === 'boolean' &&
            typeof item.imageUrl === 'string' &&
            typeof item.createdAt === 'string',
    );

const initialState: RestaurantsSliceState = {
    restaurants: loadFromStorage<Restaurant[]>(
        STORAGE_KEYS.RESTAURANTS,
        DEFAULT_RESTAURANTS,
        isValidRestaurantList,
    ),
    menuItems: loadFromStorage<MenuItem[]>(
        STORAGE_KEYS.MENU_ITEMS,
        [],
        isValidMenuItemList,
    ),
};

const restaurantsSlice = createSlice({
    name: 'restaurants',
    initialState,
    reducers: {
        addRestaurant: (state, action: PayloadAction<Restaurant>) => {
            state.restaurants.unshift(action.payload);
        },
        updateRestaurant: (state, action: PayloadAction<Restaurant>) => {
            const index = state.restaurants.findIndex(
                (restaurant) => restaurant.id === action.payload.id,
            );

            if (index !== -1) {
                state.restaurants[index] = action.payload;
            }
        },
        deleteRestaurant: (state, action: PayloadAction<string>) => {
            state.restaurants = state.restaurants.filter(
                (restaurant) => restaurant.id !== action.payload,
            );
            state.menuItems = state.menuItems.filter(
                (item) => item.restaurantId !== action.payload,
            );
        },
    },
});

export const { addRestaurant, updateRestaurant, deleteRestaurant } =
    restaurantsSlice.actions;
export const restaurantsReducer = restaurantsSlice.reducer;
