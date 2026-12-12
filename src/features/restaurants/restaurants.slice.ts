import { STORAGE_KEYS } from '@constants';
import { createSlice } from '@reduxjs/toolkit';
import { isRecord, loadFromStorage } from '@utils';

import type {
    MenuItem,
    Restaurant,
    RestaurantsSliceState,
} from './restaurants.types';

const isValidRestaurantList = (value: unknown): value is Restaurant[] =>
    Array.isArray(value) &&
    value.every(
        (restaurant) =>
            isRecord(restaurant) &&
            typeof restaurant.id === 'string' &&
            typeof restaurant.ownerId === 'string' &&
            typeof restaurant.name === 'string' &&
            Array.isArray(restaurant.cuisines) &&
            Array.isArray(restaurant.storeHours),
    );

const isValidMenuItemList = (value: unknown): value is MenuItem[] =>
    Array.isArray(value) &&
    value.every(
        (item) =>
            isRecord(item) &&
            typeof item.id === 'string' &&
            typeof item.restaurantId === 'string' &&
            typeof item.name === 'string' &&
            typeof item.price === 'number' &&
            Number.isFinite(item.price) &&
            typeof item.stock === 'number' &&
            Number.isFinite(item.stock),
    );

const initialState: RestaurantsSliceState = {
    restaurants: loadFromStorage<Restaurant[]>(
        STORAGE_KEYS.RESTAURANTS,
        [],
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
    reducers: {},
});

export const restaurantsReducer = restaurantsSlice.reducer;
