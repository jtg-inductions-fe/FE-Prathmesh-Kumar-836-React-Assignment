import type { Coupon } from '@models';

export const MOCK_COUPONS: Coupon[] = [
    {
        id: 'cpn-1',
        restaurantId: 'rest-1',
        code: 'WELCOME15',
        discountPercent: 15,
        isActive: true,
        createdAt: '2026-12-01T10:00:00Z',
    },
    {
        id: 'cpn-2',
        restaurantId: 'rest-1',
        code: 'LUNCH20',
        discountPercent: 20,
        isActive: true,
        createdAt: '2026-12-02T10:00:00Z',
    },
    {
        id: 'cpn-3',
        restaurantId: 'rest-3',
        code: 'FESTIVE10',
        discountPercent: 10,
        isActive: false,
        createdAt: '2026-12-03T10:00:00Z',
    },
];
