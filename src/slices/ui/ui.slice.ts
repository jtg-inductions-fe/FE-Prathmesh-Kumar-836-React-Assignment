import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

import type { ShowNotificationPayload, UiSliceState } from './ui.types';

const initialState: UiSliceState = {
    notification: {
        id: 0,
        isOpen: false,
        message: '',
        severity: 'info',
        groupKey: null,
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
            const nextGroupKey = payload.groupKey ?? null;
            const shouldReuseToast =
                notification.isOpen &&
                Boolean(nextGroupKey) &&
                notification.groupKey === nextGroupKey;

            if (!shouldReuseToast) {
                notification.id += 1;
            }

            notification.isOpen = true;
            notification.message = payload.message;
            notification.severity = payload.severity ?? 'info';
            notification.groupKey = nextGroupKey;
        },
        hideNotification: ({ notification }) => {
            notification.isOpen = false;
            notification.groupKey = null;
        },
    },
});

export const { showNotification, hideNotification } = uiSlice.actions;
export const uiReducer = uiSlice.reducer;
