export interface Coupon {
    id: string;
    restaurantId: string;
    code: string;
    discountPercent: number;
    isActive: boolean;
    createdAt: string;
}
