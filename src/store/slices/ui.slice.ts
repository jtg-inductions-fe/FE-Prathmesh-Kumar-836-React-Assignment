import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

export type NotificationSeverity = 'success' | 'error' | 'warning' | 'info';

export interface UiSliceState {
    notification: {
        id: number;
        isOpen: boolean;
        message: string;
        severity: NotificationSeverity;
    };
}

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
            action: PayloadAction<{
                message: string;
                severity?: NotificationSeverity;
            }>,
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
