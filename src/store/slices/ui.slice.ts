import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

export type NotificationSeverity = 'success' | 'error' | 'warning' | 'info';

export interface UiSliceState {
    notification: {
        open: boolean;
        message: string;
        severity: NotificationSeverity;
    };
}

const initialState: UiSliceState = {
    notification: {
        open: false,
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
            action: PayloadAction<{
                message: string;
                severity?: NotificationSeverity;
            }>,
        ) => {
            state.notification = {
                open: true,
                message: action.payload.message,
                severity: action.payload.severity ?? 'info',
            };
        },
        hideNotification: (state) => {
            state.notification.open = false;
        },
    },
});

export const { showNotification, hideNotification } = uiSlice.actions;
export const uiReducer = uiSlice.reducer;
