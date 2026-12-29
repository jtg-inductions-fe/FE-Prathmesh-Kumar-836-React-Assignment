export const API_CONFIG = {
    BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
} as const;

export const API_ENDPOINTS = {
    USERS: '/users',
    RESTAURANTS: '/restaurants',
    MENU_ITEMS: '/menuItems',
    ORDERS: '/orders',
    COUPONS: '/coupons',
} as const;

export const API_TAGS = {
    USER: 'User',
    RESTAURANT: 'Restaurant',
    MENU_ITEM: 'MenuItem',
    ORDER: 'Order',
    COUPON: 'Coupon',
} as const;
