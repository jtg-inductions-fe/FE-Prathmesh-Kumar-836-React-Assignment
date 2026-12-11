import type { UserRole } from '@models';

export const NAVBAR_TEXT = {
    BRAND_NAME: 'ZestPlate',
    ROLE_LABELS: {
        customer: 'Customer',
        owner: 'Restaurant Partner',
    } satisfies Record<UserRole, string>,
    NAV_LABELS: {
        RESTAURANTS_CUSTOMER: 'Restaurants',
        RESTAURANTS_OWNER: 'My Restaurants',
        ORDERS: 'Orders',
        COUPONS: 'Coupons',
    },
    ARIA: {
        PRIMARY_NAVIGATION: 'Primary navigation',
        OPEN_MENU: 'Open navigation menu',
        CART: 'View cart',
        ACCOUNT_MENU: 'Account options',
    },
    LOGOUT: 'Log Out',
} as const;
