import { API_ENDPOINTS, API_TAGS } from '@constants';
import type { Order, OrderStatus } from '@slices';

import { baseApi } from './baseApi';

type UpdateOrderStatusRequest = {
    orderId: string;
    status: OrderStatus;
    updatedAt: string;
};

export const ordersApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getOrders: builder.query<Order[], void>({
            query: () => API_ENDPOINTS.ORDERS,
            providesTags: [API_TAGS.ORDER],
        }),
        createOrder: builder.mutation<Order, Order>({
            query: (order) => ({
                url: API_ENDPOINTS.ORDERS,
                method: 'POST',
                body: order,
            }),
            invalidatesTags: [API_TAGS.ORDER],
        }),
        updateOrderStatus: builder.mutation<Order, UpdateOrderStatusRequest>({
            query: ({ orderId, status, updatedAt }) => ({
                url: `${API_ENDPOINTS.ORDERS}/${orderId}`,
                method: 'PATCH',
                body: { status, updatedAt },
            }),
            invalidatesTags: [API_TAGS.ORDER],
        }),
    }),
});

export const {
    useCreateOrderMutation,
    useGetOrdersQuery,
    useUpdateOrderStatusMutation,
} = ordersApi;
