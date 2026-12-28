export const CHECKOUT_SUMMARY_DEFAULTS = {
    CURRENCY_SYMBOL: '₹',
    SUMMARY_TITLE: 'Checkout Summary',
    ITEMS_IN_CART_LABEL: 'Items in cart',
    ITEM_COUNT_LABEL: (count: number) =>
        `${count} ${count === 1 ? 'item' : 'items'}`,
    SUBTOTAL_LABEL: 'Subtotal',
    BOOKING_FEE_LABEL: 'Booking Fee',
    BOOKING_FEE_HINT: 'Higher of ₹20 or 1% of subtotal',
    PAYMENT_METHOD_LABEL: 'Payment',
    TOTAL_LABEL: 'Total',
    PLACE_ORDER_LABEL: 'Place Order',
    PLACING_ORDER_LABEL: 'Placing Order...',
    ADD_MORE_ITEMS: 'Add More Items',
} as const;
