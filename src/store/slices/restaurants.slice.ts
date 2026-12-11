import { STORAGE_KEYS } from '@constants';
import { MOCK_MENU_ITEMS, MOCK_RESTAURANTS } from '@mocks';
import type { DailyStoreHours, MenuItem, Restaurant } from '@models';
import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import { loadFromStorage } from '@utils';

export interface RestaurantsSliceState {
    restaurants: Restaurant[];
    menuItems: MenuItem[];
}

const initialState: RestaurantsSliceState = {
    restaurants: loadFromStorage<Restaurant[]>(
        STORAGE_KEYS.RESTAURANTS,
        MOCK_RESTAURANTS,
    ),
    menuItems: loadFromStorage<MenuItem[]>(
        STORAGE_KEYS.MENU_ITEMS,
        MOCK_MENU_ITEMS,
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
                (r) => r.id === action.payload.id,
            );
            if (index !== -1) {
                state.restaurants[index] = action.payload;
            }
        },
        deleteRestaurant: (state, action: PayloadAction<string>) => {
            state.restaurants = state.restaurants.filter(
                (r) => r.id !== action.payload,
            );
            state.menuItems = state.menuItems.filter(
                (item) => item.restaurantId !== action.payload,
            );
        },
        updateStoreHours: (
            state,
            action: PayloadAction<{
                restaurantId: string;
                storeHours: DailyStoreHours[];
            }>,
        ) => {
            const target = state.restaurants.find(
                (r) => r.id === action.payload.restaurantId,
            );
            if (target) {
                target.storeHours = action.payload.storeHours;
            }
        },
        addMenuItem: (state, action: PayloadAction<MenuItem>) => {
            state.menuItems.unshift(action.payload);
        },
        updateMenuItem: (state, action: PayloadAction<MenuItem>) => {
            const index = state.menuItems.findIndex(
                (item) => item.id === action.payload.id,
            );
            if (index !== -1) {
                state.menuItems[index] = action.payload;
            }
        },
        deleteMenuItem: (state, action: PayloadAction<string>) => {
            state.menuItems = state.menuItems.filter(
                (item) => item.id !== action.payload,
            );
        },
        updateMenuItemStock: (
            state,
            action: PayloadAction<{ menuItemId: string; stock: number }>,
        ) => {
            const target = state.menuItems.find(
                (item) => item.id === action.payload.menuItemId,
            );
            if (target) {
                target.stock = Math.max(0, action.payload.stock);
            }
        },
        decrementMenuItemStock: (
            state,
            action: PayloadAction<{ menuItemId: string; quantity: number }>,
        ) => {
            const target = state.menuItems.find(
                (item) => item.id === action.payload.menuItemId,
            );
            if (target) {
                target.stock = Math.max(
                    0,
                    target.stock - action.payload.quantity,
                );
            }
        },
    },
});

export const {
    addRestaurant,
    updateRestaurant,
    deleteRestaurant,
    updateStoreHours,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    updateMenuItemStock,
    decrementMenuItemStock,
} = restaurantsSlice.actions;
export const restaurantsReducer = restaurantsSlice.reducer;
