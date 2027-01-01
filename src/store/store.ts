import { combineReducers, configureStore } from '@reduxjs/toolkit';

import { baseApi } from '@services';
import { sliceReducers } from '@slices';

import {
    createPersistedReducer,
    createPersistor,
    PERSIST_IGNORED_ACTIONS,
} from './store.persist';

export const rootReducer = combineReducers({
    ...sliceReducers,
    [baseApi.reducerPath]: baseApi.reducer,
});

export const store = configureStore({
    reducer: createPersistedReducer(rootReducer),
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: PERSIST_IGNORED_ACTIONS,
            },
        }).concat(baseApi.middleware),
});

export const persistor = createPersistor(store);
