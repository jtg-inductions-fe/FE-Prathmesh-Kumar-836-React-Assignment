export const CART_CONTAINER_MESSAGES = {
    PAYMENT_METHOD: 'Cash on Delivery',
    ITEM_REMOVED: (name: string) => `Removed "${name}" from cart.`,
    CART_CLEARED: 'Cleared your cart.',
    MAX_STOCK_REACHED: (name: string, stock: number) =>
        `Only ${stock} ${stock === 1 ? 'unit' : 'units'} of "${name}" available.`,
    ORDER_PLACED: 'Order placed! Track it in your Orders portal.',
    STOCK_UNAVAILABLE: (name: string) =>
        `"${name}" is out of stock or exceeds available quantity. Please update your cart.`,
} as const;
