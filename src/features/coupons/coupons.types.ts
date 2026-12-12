export interface Coupon {
    id: string;
    restaurantId: string;
    code: string;
    discountPercent: number;
    isActive: boolean;
    createdAt: string;
}

export interface CouponsSliceState {
    coupons: Coupon[];
}
