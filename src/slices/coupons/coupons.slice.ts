import { createSlice } from '@reduxjs/toolkit';

import type { CouponsSliceState } from './coupons.types';

const initialState: CouponsSliceState = {
    coupons: [],
};

const couponsSlice = createSlice({
    name: 'coupons',
    initialState,
    reducers: {},
});

export const couponsReducer = couponsSlice.reducer;
