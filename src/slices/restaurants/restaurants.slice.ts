import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { MOCK_MENU_ITEMS, MOCK_RESTAURANTS } from '@mocks';

import type { Restaurant, RestaurantsSliceState } from './restaurants.types';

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
