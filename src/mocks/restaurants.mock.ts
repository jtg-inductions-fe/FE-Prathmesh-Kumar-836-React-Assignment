import type { DailyStoreHours, Restaurant } from '@models';

const DEFAULT_HOURS: DailyStoreHours[] = [
    { day: 'Monday', openTime: '10:00', closeTime: '23:00', isClosed: false },
    { day: 'Tuesday', openTime: '10:00', closeTime: '23:00', isClosed: false },
    {
        day: 'Wednesday',
        openTime: '10:00',
        closeTime: '23:00',
        isClosed: false,
    },
    { day: 'Thursday', openTime: '10:00', closeTime: '23:00', isClosed: false },
    { day: 'Friday', openTime: '10:00', closeTime: '23:30', isClosed: false },
    { day: 'Saturday', openTime: '10:00', closeTime: '23:30', isClosed: false },
    { day: 'Sunday', openTime: '10:00', closeTime: '23:00', isClosed: false },
];

export const MOCK_RESTAURANTS: Restaurant[] = [
    {
        id: 'rest-1',
        ownerId: 'usr-owner-1',
        name: 'Spice Garden',
        cuisines: ['North Indian', 'Curry'],
        address: '42 MG Road, Indiranagar',
        rating: 4.6,
        deliveryTimeLabel: '25-30 min',
        dietaryType: 'both',
        imageUrl:
            'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
        isOpen: true,
        storeHours: DEFAULT_HOURS,
        createdAt: '2026-12-01T09:30:00Z',
    },
    {
        id: 'rest-2',
        ownerId: 'usr-owner-2',
        name: 'Bistro Verde',
        cuisines: ['Mediterranean', 'Healthy'],
        address: '18 Church Street, Bengaluru',
        rating: 4.8,
        deliveryTimeLabel: '20-25 min',
        dietaryType: 'veg',
        imageUrl:
            'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
        isOpen: true,
        storeHours: DEFAULT_HOURS,
        createdAt: '2026-12-01T10:15:00Z',
    },
    {
        id: 'rest-3',
        ownerId: 'usr-owner-1',
        name: 'Tandoor Express',
        cuisines: ['Grill', 'Kebabs'],
        address: '77 Koramangala 4th Block',
        rating: 4.5,
        deliveryTimeLabel: '30-35 min',
        dietaryType: 'non-veg',
        imageUrl:
            'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80',
        isOpen: true,
        storeHours: DEFAULT_HOURS,
        createdAt: '2026-12-01T11:00:00Z',
    },
];
