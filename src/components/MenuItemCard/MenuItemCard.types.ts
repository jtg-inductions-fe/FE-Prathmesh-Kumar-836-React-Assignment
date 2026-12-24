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
    onStockChange?: (nextStock: number) => void;
    maxStock?: number;
    ownerActions?: ReactNode;
    addToCartLabel?: string;
    outOfStockLabel?: string;
    cannotAddLabel?: string;
};
