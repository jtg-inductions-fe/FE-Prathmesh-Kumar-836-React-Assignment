export type CartPageItem = {
    menuItemId: string;
    name: string;
    imageUrl: string;
    isVeg: boolean;
    price: number;
    stock: number;
    quantity: number;
    lineTotal: number;
};

export type CartPageProps = {
    restaurantName: string | null;
    restaurantPath: string | null;
    items: CartPageItem[];
    totalItemsCount: number;
    subtotal: number;
    bookingFee: number;
    totalAmount: number;
    paymentMethodLabel: string;
    backPath: string;
    isPlacingOrder?: boolean;
    onIncrementItem: (menuItemId: string) => void;
    onDecrementItem: (menuItemId: string) => void;
    onRemoveItem: (menuItemId: string) => void;
    onClearCart: () => void;
    onPlaceOrder: () => void;
    onBrowseRestaurants: () => void;
};
