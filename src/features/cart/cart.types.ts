export interface CartItem {
    menuItemId: string;
    quantity: number;
}

export interface CartState {
    restaurantId: string | null;
    items: CartItem[];
    appliedCouponCode: string | null;
}
