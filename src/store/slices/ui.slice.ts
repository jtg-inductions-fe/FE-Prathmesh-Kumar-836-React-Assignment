import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

export type NotificationSeverity = 'success' | 'error' | 'warning' | 'info';

export interface UiSliceState {
    notification: {
        isOpen: boolean;
        message: string;
        severity: NotificationSeverity;
    };
}

const initialState: UiSliceState = {
    notification: {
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
            action: PayloadAction<{
                message: string;
                severity?: NotificationSeverity;
            }>,
        ) => {
            state.notification = {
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
