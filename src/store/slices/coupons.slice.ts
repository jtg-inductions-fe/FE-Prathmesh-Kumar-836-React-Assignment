import { STORAGE_KEYS } from '@constants';
import { MOCK_COUPONS } from '@mocks';
import type { Coupon, CouponsSliceState } from '@models';
import { createSlice } from '@reduxjs/toolkit';
import { isRecord, loadFromStorage } from '@utils';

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
    reducers: {},
});

export const couponsReducer = couponsSlice.reducer;
