import { createSlice } from '@reduxjs/toolkit';

import type { RestaurantsSliceState } from './restaurants.types';

const initialState: RestaurantsSliceState = {
    restaurants: [],
    menuItems: [],
};

const restaurantsSlice = createSlice({
    name: 'restaurants',
    initialState,
    reducers: {},
});

export const restaurantsReducer = restaurantsSlice.reducer;
