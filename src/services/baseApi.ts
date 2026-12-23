import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { API_CONFIG } from '@constants';

export const API_TAGS = {
    USER: 'User',
    RESTAURANT: 'Restaurant',
    MENU_ITEM: 'MenuItem',
    ORDER: 'Order',
    COUPON: 'Coupon',
} as const;

export const baseApi = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({
        baseUrl: API_CONFIG.BASE_URL,
    }),
    tagTypes: Object.values(API_TAGS),
    endpoints: () => ({}),
});
