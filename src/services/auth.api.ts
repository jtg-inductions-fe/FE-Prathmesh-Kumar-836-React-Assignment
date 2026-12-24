import { API_ENDPOINTS } from '@constants';
import type { User } from '@slices';

import { API_TAGS, baseApi } from './baseApi';

export const authApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getUsersByEmail: builder.query<User[], string>({
            query: (email) => ({
                url: API_ENDPOINTS.USERS,
                params: { email },
            }),
            providesTags: [API_TAGS.USER],
        }),
        createUser: builder.mutation<User, User>({
            query: (user) => ({
                url: API_ENDPOINTS.USERS,
                method: 'POST',
                body: user,
            }),
            invalidatesTags: [API_TAGS.USER],
        }),
    }),
});

export const { useCreateUserMutation, useLazyGetUsersByEmailQuery } = authApi;
