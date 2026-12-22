import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

import type { ShowNotificationPayload, UiSliceState } from './ui.types';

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
            { notification },
            { payload }: PayloadAction<ShowNotificationPayload>,
        ) => {
            notification.id += 1;
            notification.isOpen = true;
            notification.message = payload.message;
            notification.severity = payload.severity ?? 'info';
        },
        hideNotification: ({ notification }) => {
            notification.isOpen = false;
        },
    },
});

export const { showNotification, hideNotification } = uiSlice.actions;
export const uiReducer = uiSlice.reducer;
