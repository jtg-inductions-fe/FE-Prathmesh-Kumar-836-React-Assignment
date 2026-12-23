import type { UserRole } from '@slices';

export const HEADER_TEXT = {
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
        CART: (count: number) =>
            count > 0
                ? `View cart (${count} ${count === 1 ? 'item' : 'items'})`
                : 'View cart',
        ACCOUNT_MENU: 'Account options',
    },
    PROFILE_GREETING: (firstName: string) =>
        firstName ? `Hi, ${firstName}` : 'Hi',
    LOGOUT: 'Log Out',
} as const;
