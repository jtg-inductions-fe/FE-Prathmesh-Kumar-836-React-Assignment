export type CartItem = {
    menuItemId: string;
    quantity: number;
};

export type CartState = {
    restaurantId: string | null;
    items: CartItem[];
    appliedCouponCode: string | null;
};
