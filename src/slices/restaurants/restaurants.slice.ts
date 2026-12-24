import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { MOCK_MENU_ITEMS, MOCK_RESTAURANTS } from '@mocks';

import { RESTAURANT } from './restaurants.constants';
import type {
    DailyStoreHours,
    MenuItem,
    Restaurant,
    RestaurantsSliceState,
} from './restaurants.types';
import { createOrder } from '../orders';

const initialState: RestaurantsSliceState = {
    restaurants: MOCK_RESTAURANTS,
    menuItems: MOCK_MENU_ITEMS,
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
        updateRestaurantStoreHours: (
            state,
            action: PayloadAction<{
                restaurantId: string;
                storeHours: DailyStoreHours[];
            }>,
        ) => {
            const target = state.restaurants.find(
                (restaurant) => restaurant.id === action.payload.restaurantId,
            );

            if (target) {
                target.storeHours = action.payload.storeHours;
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
            action: PayloadAction<{ id: string; stock: number }>,
        ) => {
            const target = state.menuItems.find(
                (item) => item.id === action.payload.id,
            );

            if (!target) {
                return;
            }

            const normalizedStock = Number.isFinite(action.payload.stock)
                ? Math.trunc(action.payload.stock)
                : 0;

            target.stock = Math.max(
                0,
                Math.min(RESTAURANT.MENU.ITEM_STOCK.MAX_LEN, normalizedStock),
            );
        },
    },
    extraReducers: (builder) => {
        builder.addCase(createOrder, (state, action) => {
            for (const orderedItem of action.payload.items) {
                const target = state.menuItems.find(
                    (item) => item.id === orderedItem.menuItemId,
                );

                if (target) {
                    target.stock = Math.max(
                        0,
                        target.stock - orderedItem.quantity,
                    );
                }
            }
        });
    },
});

export const {
    addMenuItem,
    addRestaurant,
    deleteMenuItem,
    deleteRestaurant,
    updateMenuItem,
    updateMenuItemStock,
    updateRestaurant,
    updateRestaurantStoreHours,
} = restaurantsSlice.actions;
export const restaurantsReducer = restaurantsSlice.reducer;
