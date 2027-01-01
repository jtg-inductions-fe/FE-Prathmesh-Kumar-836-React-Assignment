export const ROUTES = {
    ROOT: '/',
    AUTH: '/auth',
    RESTAURANTS: '/restaurants',
    RESTAURANT_DETAILS: (id = ':id') => `/restaurants/${id}`,
    CART: '/cart',
    ORDERS: '/orders',
    COUPONS: '/coupons',
} as const;
