export const MENU_ITEM_CARD_DEFAULTS = {
    CURRENCY_SYMBOL: '₹',
    MAX_STOCK: 10000,
    STOCK_LABEL: (stock: number) => `Stock: ${stock}`,
    ADD_TO_CART_LABEL: 'Add to Cart',
    OUT_OF_STOCK_LABEL: 'Out of Stock',
    CANNOT_ADD_LABEL: 'Cannot add to cart',
    DECREASE_QUANTITY_ARIA: (name: string) => `Remove one ${name} from cart`,
    INCREASE_QUANTITY_ARIA: (name: string) => `Add one more ${name} to cart`,
    DECREASE_STOCK_ARIA: (name: string) => `Decrease stock for ${name}`,
    INCREASE_STOCK_ARIA: (name: string) => `Increase stock for ${name}`,
    STOCK_INPUT_ARIA: (name: string) => `Stock quantity for ${name}`,
} as const;
