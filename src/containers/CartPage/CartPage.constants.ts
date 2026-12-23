export const CART_CONTAINER_MESSAGES = {
    ITEM_REMOVED: (name: string) => `Removed "${name}" from cart.`,
    CART_CLEARED: 'Cleared your cart.',
} as const;
