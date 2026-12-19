import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

import type { ShowNotificationPayload, UiSliceState } from './store.types';

const initialState: UiSliceState = {
    notification: {
        id: 0,
        isOpen: false,
        message: '',
        severity: 'info',
    },
};

const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        showNotification: (
            state,
            action: PayloadAction<ShowNotificationPayload>,
        ) => {
            state.notification = {
                id: state.notification.id + 1,
                isOpen: true,
                message: action.payload.message,
                severity: action.payload.severity ?? 'info',
            };
        },
        hideNotification: (state) => {
            state.notification.isOpen = false;
        },
    },
});

export const { showNotification, hideNotification } = uiSlice.actions;
export const uiReducer = uiSlice.reducer;
