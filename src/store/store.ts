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
import {
    authReducer,
    cartReducer,
    couponsReducer,
    ordersReducer,
    restaurantsReducer,
} from '@slices';

import { uiReducer } from './ui.slice';

const rootReducer = combineReducers({
    auth: authReducer,
    restaurants: restaurantsReducer,
    cart: cartReducer,
    orders: ordersReducer,
    coupons: couponsReducer,
    ui: uiReducer,
    [baseApi.reducerPath]: baseApi.reducer,
});

export type RootState = ReturnType<typeof rootReducer>;

const persistConfig: PersistConfig<RootState> = {
    key: STORAGE_KEYS.ROOT,
    storage,
    whitelist: ['auth', 'cart'],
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

export type AppDispatch = typeof store.dispatch;
