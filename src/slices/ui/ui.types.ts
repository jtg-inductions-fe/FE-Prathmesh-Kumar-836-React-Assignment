export type NotificationSeverity = 'success' | 'error' | 'warning' | 'info';

export interface UiNotificationState {
    id: number;
    isOpen: boolean;
    message: string;
    severity: NotificationSeverity;
}

export interface UiSliceState {
    notification: UiNotificationState;
}

export interface ShowNotificationPayload {
    message: string;
    severity?: NotificationSeverity;
}
