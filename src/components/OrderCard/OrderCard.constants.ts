export const ORDER_CARD_TEXT = {
    ORDER_ID_PREFIX: '#',
    SUMMARY_ITEMS_TITLE: 'Order Items',
    ITEM_QUANTITY_NAME: (qty: number, name: string) => `${qty}x ${name}`,
    TOTAL_SUMMARY_LABEL: (formattedTotal: string) => `Total: ${formattedTotal}`,
    BOOKING_FEE_LABEL: 'Booking Fee',
    DISCOUNT_LABEL: (code: string | null) =>
        code ? `Discount (${code})` : 'Discount',
    PAYMENT_LABEL: 'Payment',
    VIEW_RESTAURANT_LABEL: 'View Restaurant',
} as const;
