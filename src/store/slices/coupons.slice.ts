import { STORAGE_KEYS } from '@constants';
import { MOCK_COUPONS } from '@mocks';
import type { Coupon } from '@models';
import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import { loadFromStorage } from '@utils';

export interface CouponsSliceState {
    coupons: Coupon[];
}

const initialState: CouponsSliceState = {
    coupons: loadFromStorage<Coupon[]>(STORAGE_KEYS.COUPONS, MOCK_COUPONS),
};

const couponsSlice = createSlice({
    name: 'coupons',
    initialState,
    reducers: {
        addCoupon: (state, action: PayloadAction<Coupon>) => {
            state.coupons.unshift(action.payload);
        },
        updateCoupon: (state, action: PayloadAction<Coupon>) => {
            const index = state.coupons.findIndex(
                (c) => c.id === action.payload.id,
            );
            if (index !== -1) {
                state.coupons[index] = action.payload;
            }
        },
        deleteCoupon: (state, action: PayloadAction<string>) => {
            state.coupons = state.coupons.filter(
                (c) => c.id !== action.payload,
            );
        },
    },
});

export const { addCoupon, updateCoupon, deleteCoupon } = couponsSlice.actions;
export const couponsReducer = couponsSlice.reducer;
