import { STORAGE_KEYS } from '@constants';
import { MOCK_COUPONS } from '@mocks';
import type { Coupon } from '@models';
import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import { isRecord, loadFromStorage } from '@utils';

export interface CouponsSliceState {
    coupons: Coupon[];
}

const isValidCouponList = (value: unknown): value is Coupon[] =>
    Array.isArray(value) &&
    value.every(
        (coupon) =>
            isRecord(coupon) &&
            typeof coupon.id === 'string' &&
            typeof coupon.restaurantId === 'string' &&
            typeof coupon.code === 'string' &&
            typeof coupon.discountPercent === 'number' &&
            Number.isFinite(coupon.discountPercent) &&
            typeof coupon.isActive === 'boolean',
    );

const initialState: CouponsSliceState = {
    coupons: loadFromStorage<Coupon[]>(
        STORAGE_KEYS.COUPONS,
        MOCK_COUPONS,
        isValidCouponList,
    ),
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
