export const ORDERS_PAGE_TEXT = {
    CURRENCY_SYMBOL: '₹',
    TITLE: 'Orders & Live Tracking',
    SUBTITLE: 'Unified Customer & Owner Order Portal',
    ORDER_ID_PREFIX: '#',
    SUMMARY_ITEMS_TITLE: 'Order Items',
    ORDER_PROGRESS_TITLE: 'Order Progress',
    ITEM_QUANTITY_NAME: (qty: number, name: string) => `${qty}x ${name}`,
    TOTAL_SUMMARY_LABEL: (formattedTotal: string) => `Total: ${formattedTotal}`,
    BOOKING_FEE_LABEL: 'Booking Fee',
    DISCOUNT_LABEL: (code: string | null) =>
        code ? `Discount (${code})` : 'Discount',
    PAYMENT_LABEL: 'Payment',
    VIEW_RESTAURANT_LABEL: 'View Restaurant',
    REJECTED_TITLE: 'Order Rejected',
    REJECTED_DESCRIPTION:
        'Pending → Rejected. This order was declined by the restaurant.',
    EMPTY_CUSTOMER_TITLE: 'No orders yet',
    EMPTY_CUSTOMER_DESCRIPTION:
        'Place your first order from a restaurant to track it here.',
    BROWSE_RESTAURANTS_LABEL: 'Browse Restaurants',
    EMPTY_OWNER_TITLE: 'No incoming orders yet',
    EMPTY_OWNER_DESCRIPTION:
        'Customer orders for your restaurants will appear here once placed.',
    OWNER_ACTIONS: {
        ACCEPT: 'Accept Order',
        REJECT: 'Reject Order',
        START_PREPARING: 'Start Preparing',
        MARK_OUT_FOR_DELIVERY: 'Mark Out for Delivery',
        MARK_DELIVERED: 'Mark Delivered',
        AVAILABLE_AFTER_ACCEPTING: 'Available after accepting',
        AVAILABLE_WHILE_PREPARING: 'Available while preparing',
        COMPLETED_NOTE: 'Order delivered — no further actions.',
        REJECTED_NOTE: 'Order rejected — no further actions.',
    },
} as const;
