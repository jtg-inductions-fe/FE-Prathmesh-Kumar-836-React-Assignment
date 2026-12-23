export type CartPageItem = {
    menuItemId: string;
    name: string;
    imageUrl: string;
    isVeg: boolean;
    price: number;
    quantity: number;
};

export type CartPageProps = {
    restaurantName: string | null;
    restaurantPath: string | null;
    items: CartPageItem[];
    totalItemsCount: number;
    backPath: string;
    onRemoveItem: (menuItemId: string) => void;
    onClearCart: () => void;
    onBrowseRestaurants: () => void;
};
