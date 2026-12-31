import { API_ENDPOINTS, API_TAGS } from '@constants';
import type { MenuItem, Restaurant } from '@slices';

import { baseApi } from './baseApi';

export const restaurantsApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getRestaurants: builder.query<Restaurant[], void>({
            query: () => API_ENDPOINTS.RESTAURANTS,
            providesTags: [API_TAGS.RESTAURANT],
        }),
        createRestaurant: builder.mutation<Restaurant, Restaurant>({
            query: (restaurant) => ({
                url: API_ENDPOINTS.RESTAURANTS,
                method: 'POST',
                body: restaurant,
            }),
            invalidatesTags: [API_TAGS.RESTAURANT],
        }),
        updateRestaurant: builder.mutation<Restaurant, Restaurant>({
            query: (restaurant) => ({
                url: `${API_ENDPOINTS.RESTAURANTS}/${restaurant.id}`,
                method: 'PATCH',
                body: restaurant,
            }),
            invalidatesTags: [API_TAGS.RESTAURANT],
        }),
        deleteRestaurant: builder.mutation<void, string>({
            query: (restaurantId) => ({
                url: `${API_ENDPOINTS.RESTAURANTS}/${restaurantId}`,
                method: 'DELETE',
            }),
            invalidatesTags: [API_TAGS.RESTAURANT, API_TAGS.MENU_ITEM],
        }),
        getMenuItems: builder.query<MenuItem[], void>({
            query: () => API_ENDPOINTS.MENU_ITEMS,
            providesTags: [API_TAGS.MENU_ITEM],
        }),
        createMenuItem: builder.mutation<MenuItem, MenuItem>({
            query: (item) => ({
                url: API_ENDPOINTS.MENU_ITEMS,
                method: 'POST',
                body: item,
            }),
            invalidatesTags: [API_TAGS.MENU_ITEM],
        }),
        updateMenuItem: builder.mutation<MenuItem, MenuItem>({
            query: (item) => ({
                url: `${API_ENDPOINTS.MENU_ITEMS}/${item.id}`,
                method: 'PATCH',
                body: item,
            }),
            invalidatesTags: [API_TAGS.MENU_ITEM],
        }),
        deleteMenuItem: builder.mutation<void, string>({
            query: (menuItemId) => ({
                url: `${API_ENDPOINTS.MENU_ITEMS}/${menuItemId}`,
                method: 'DELETE',
            }),
            invalidatesTags: [API_TAGS.MENU_ITEM],
        }),
    }),
});

export const {
    useCreateMenuItemMutation,
    useCreateRestaurantMutation,
    useDeleteMenuItemMutation,
    useDeleteRestaurantMutation,
    useGetMenuItemsQuery,
    useGetRestaurantsQuery,
    useUpdateMenuItemMutation,
    useUpdateRestaurantMutation,
} = restaurantsApi;
