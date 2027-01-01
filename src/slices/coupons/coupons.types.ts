export type Coupon = {
    id: string;
    restaurantId: string;
    code: string;
    discountPercent: number;
    isActive: boolean;
    createdAt: string;
};

export type CouponsSliceState = {
    coupons: Coupon[];
};
