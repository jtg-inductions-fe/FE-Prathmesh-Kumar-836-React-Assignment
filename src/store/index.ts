import { STORAGE_KEYS } from '@constants';
import {
    authReducer,
    cartReducer,
    couponsReducer,
    ordersReducer,
    restaurantsReducer,
} from '@features';
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { saveToStorage } from '@utils';

import { uiReducer } from './ui.slice';

const rootReducer = combineReducers({
    auth: authReducer,
    restaurants: restaurantsReducer,
    cart: cartReducer,
    orders: ordersReducer,
    coupons: couponsReducer,
    ui: uiReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

export const store = configureStore({
    reducer: rootReducer,
});

export type AppDispatch = typeof store.dispatch;

let prevState = store.getState();

/* Persist domain slices outside reducers to keep slice reducers pure */
store.subscribe(() => {
    const nextState = store.getState();

    if (nextState.auth !== prevState.auth) {
        saveToStorage(STORAGE_KEYS.AUTH, nextState.auth);
    }
    if (
        nextState.restaurants.restaurants !== prevState.restaurants.restaurants
    ) {
        saveToStorage(
            STORAGE_KEYS.RESTAURANTS,
            nextState.restaurants.restaurants,
        );
    }
    if (nextState.restaurants.menuItems !== prevState.restaurants.menuItems) {
        saveToStorage(STORAGE_KEYS.MENU_ITEMS, nextState.restaurants.menuItems);
    }
    if (nextState.cart !== prevState.cart) {
        saveToStorage(STORAGE_KEYS.CART, nextState.cart);
    }
    if (nextState.orders.orders !== prevState.orders.orders) {
        saveToStorage(STORAGE_KEYS.ORDERS, nextState.orders.orders);
    }
    if (nextState.coupons.coupons !== prevState.coupons.coupons) {
        saveToStorage(STORAGE_KEYS.COUPONS, nextState.coupons.coupons);
    }

    prevState = nextState;
});

export { useAppDispatch, useAppSelector } from './hooks';
export type {
    NotificationSeverity,
    ShowNotificationPayload,
    UiNotificationState,
    UiSliceState,
} from './store.types';
export { hideNotification, showNotification } from './ui.slice';
