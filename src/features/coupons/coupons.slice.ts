import { createSlice } from '@reduxjs/toolkit';

import { STORAGE_KEYS } from '@constants';
import { isFiniteNumber, isRecord, loadFromStorage } from '@utils';

import type { Coupon, CouponsSliceState } from './coupons.types';

const isValidCouponList = (value: unknown): value is Coupon[] =>
    Array.isArray(value) &&
    value.every(
        (coupon) =>
            isRecord(coupon) &&
            typeof coupon.id === 'string' &&
            typeof coupon.restaurantId === 'string' &&
            typeof coupon.code === 'string' &&
            isFiniteNumber(coupon.discountPercent) &&
            typeof coupon.isActive === 'boolean' &&
            typeof coupon.createdAt === 'string',
    );

const initialState: CouponsSliceState = {
    coupons: loadFromStorage<Coupon[]>(
        STORAGE_KEYS.COUPONS,
        [],
        isValidCouponList,
    ),
};

const couponsSlice = createSlice({
    name: 'coupons',
    initialState,
    reducers: {},
});

export const couponsReducer = couponsSlice.reducer;
