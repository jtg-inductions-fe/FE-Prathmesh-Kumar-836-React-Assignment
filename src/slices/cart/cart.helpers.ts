import type { CartItem } from './cart.types';

export const getCartItemCount = (items: CartItem[]): number =>
    items.reduce((sum, item) => sum + item.quantity, 0);

export const calculateCartSubtotal = (
    items: ReadonlyArray<{ price: number; quantity: number }>,
): number => items.reduce((sum, item) => sum + item.price * item.quantity, 0);
