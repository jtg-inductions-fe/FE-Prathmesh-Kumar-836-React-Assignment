import type { CartItem } from './cart.types';

const MIN_BOOKING_FEE = 20;
const BOOKING_FEE_RATE = 0.01;

export const getCartItemCount = (items: CartItem[]): number =>
    items.reduce((sum, item) => sum + item.quantity, 0);

export const calculateCartSubtotal = (
    items: ReadonlyArray<{ price: number; quantity: number }>,
): number => items.reduce((sum, item) => sum + item.price * item.quantity, 0);

export const calculateBookingFee = (subtotal: number): number => {
    if (subtotal <= 0) {
        return 0;
    }

    return Number(
        Math.max(MIN_BOOKING_FEE, subtotal * BOOKING_FEE_RATE).toFixed(2),
    );
};
