import {
    FLUSH,
    PAUSE,
    PERSIST,
    type PersistConfig,
    persistReducer,
    persistStore,
    PURGE,
    REGISTER,
    REHYDRATE,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { combineReducers, configureStore } from '@reduxjs/toolkit';

import { STORAGE_KEYS } from '@constants';
import { baseApi } from '@services';
import { sliceReducers } from '@slices';

import type { RootState } from './store.types';

export const rootReducer = combineReducers({
    ...sliceReducers,
    [baseApi.reducerPath]: baseApi.reducer,
});

const persistConfig: PersistConfig<RootState> = {
    key: STORAGE_KEYS.ROOT,
    storage,
    whitelist: ['auth', 'restaurants', 'cart', 'orders', 'coupons'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [
                    FLUSH,
                    REHYDRATE,
                    PAUSE,
                    PERSIST,
                    PURGE,
                    REGISTER,
                ],
            },
        }).concat(baseApi.middleware),
});

export const persistor = persistStore(store);
