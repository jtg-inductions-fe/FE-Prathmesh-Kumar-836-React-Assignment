import type { CartItem } from './cart.types';

export const getCartItemCount = (items: CartItem[]): number =>
    items.reduce((sum, item) => sum + item.quantity, 0);
