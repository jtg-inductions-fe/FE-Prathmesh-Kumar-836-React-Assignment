export const CART_ITEM_CARD_DEFAULTS = {
    CURRENCY_SYMBOL: '₹',
    REMOVE_LABEL: 'Remove',
    REMOVE_ITEM_ARIA: (name: string) => `Remove ${name} from cart`,
    DECREASE_QUANTITY_ARIA: (name: string) => `Decrease quantity of ${name}`,
    INCREASE_QUANTITY_ARIA: (name: string) => `Increase quantity of ${name}`,
    UNIT_PRICE_LABEL: (price: number) => `₹${price} each`,
} as const;
