export const ORDERS_PAGE_TEXT = {
    CURRENCY_SYMBOL: '₹',
    TITLE_CUSTOMER: 'My Orders',
    TITLE_OWNER: 'Incoming Orders',
    SUBTITLE_CUSTOMER: 'Track your recent food orders and delivery progress.',
    SUBTITLE_OWNER: 'Review incoming restaurant orders and order summaries.',
    ORDER_ID_PREFIX: 'Order #',
    ITEMS_COUNT_LABEL: (count: number) =>
        `${count} ${count === 1 ? 'item' : 'items'}`,
    SUMMARY_ITEMS_LABEL: 'Items',
    SUMMARY_PAYMENT_LABEL: 'Payment',
    SUMMARY_TOTAL_LABEL: 'Total Paid',
    EMPTY_CUSTOMER_TITLE: 'No orders yet',
    EMPTY_CUSTOMER_DESCRIPTION:
        'Place your first order from a restaurant to track it here.',
    BROWSE_RESTAURANTS_LABEL: 'Browse Restaurants',
    EMPTY_OWNER_TITLE: 'No incoming orders yet',
    EMPTY_OWNER_DESCRIPTION:
        'Customer orders for your restaurants will appear here once placed.',
} as const;
