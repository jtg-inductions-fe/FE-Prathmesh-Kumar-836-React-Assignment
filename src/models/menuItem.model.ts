export type MenuCategory =
    | 'Starters'
    | 'Main Course'
    | 'Beverages'
    | 'Desserts';

export interface MenuItem {
    id: string;
    restaurantId: string;
    name: string;
    description: string;
    category: MenuCategory;
    price: number;
    stock: number;
    isVeg: boolean;
    imageUrl: string;
    createdAt: string;
}
