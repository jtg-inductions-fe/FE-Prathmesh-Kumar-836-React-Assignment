export const MENU_ITEM_CARD_DEFAULTS = {
    CURRENCY_SYMBOL: '₹',
    STOCK_LABEL: (stock: number) => `Stock: ${stock}`,
    ADD_TO_CART_LABEL: 'Add to Cart',
    OUT_OF_STOCK_LABEL: 'Out of Stock',
    CANNOT_ADD_LABEL: 'Cannot add to cart',
    DECREASE_QUANTITY_ARIA: (name: string) => `Remove one ${name} from cart`,
    INCREASE_QUANTITY_ARIA: (name: string) => `Add one more ${name} to cart`,
} as const;
