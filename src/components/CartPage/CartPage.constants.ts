export const CART_PAGE_TEXT = {
    CURRENCY_SYMBOL: '₹',
    TITLE: 'Your Cart',
    BACK_TO_RESTAURANTS: 'Back to Restaurants',
    ORDERING_FROM: 'Ordering from',
    ADD_MORE_ITEMS: 'Add More Items',
    CLEAR_CART_LABEL: 'Clear Cart',
    REMOVE_LABEL: 'Remove',
    REMOVE_ITEM_ARIA: (name: string) => `Remove ${name} from cart`,
    DECREASE_QUANTITY_ARIA: (name: string) => `Decrease quantity of ${name}`,
    INCREASE_QUANTITY_ARIA: (name: string) => `Increase quantity of ${name}`,
    UNIT_PRICE_LABEL: (price: number) => `₹${price} each`,
    ITEM_COUNT_LABEL: (count: number) =>
        `${count} ${count === 1 ? 'item' : 'items'}`,
    SUMMARY_TITLE: 'Cart Summary',
    ITEMS_IN_CART_LABEL: 'Items in cart',
    SUBTOTAL_LABEL: 'Subtotal',
    EMPTY_TITLE: 'Your cart is empty',
    EMPTY_DESCRIPTION:
        'Browse restaurants and add your favourite dishes to get started.',
    BROWSE_LABEL: 'Browse Restaurants',
} as const;
