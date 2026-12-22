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
import type { Reducer, Store } from '@reduxjs/toolkit';

import { STORAGE_KEYS } from '@constants';

import type { RootState } from './store.types';

export const PERSIST_IGNORED_ACTIONS = [
    FLUSH,
    REHYDRATE,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
];

const persistConfig: PersistConfig<RootState> = {
    key: STORAGE_KEYS.ROOT,
    storage,
    whitelist: ['auth', 'restaurants', 'cart', 'orders', 'coupons'],
};

/**
 * Wraps the root reducer with redux-persist localStorage persistence.
 */
export const createPersistedReducer = (reducer: Reducer<RootState>) =>
    persistReducer(persistConfig, reducer);

/**
 * Creates the redux-persist persistor instance for the given Redux store.
 */
export const createPersistor = (appStore: Store) => persistStore(appStore);
