import type { ReactNode } from 'react';

export type MenuItemCardProps = {
    name: string;
    description: string;
    price: number;
    stock: number;
    isVeg: boolean;
    imageUrl: string;
    cartQuantity?: number;
    onAddToCart?: () => void;
    onDecrementFromCart?: () => void;
    ownerActions?: ReactNode;
    addToCartLabel?: string;
    outOfStockLabel?: string;
    cannotAddLabel?: string;
};
