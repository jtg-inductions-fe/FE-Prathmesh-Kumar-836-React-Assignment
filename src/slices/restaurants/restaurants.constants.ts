import type { DailyStoreHours } from './restaurants.types';

export const DEFAULT_STORE_HOURS: DailyStoreHours[] = [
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
