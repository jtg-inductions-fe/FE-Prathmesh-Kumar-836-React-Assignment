export type NotificationSeverity = 'success' | 'error' | 'warning' | 'info';

export type UiNotificationState = {
    id: number;
    isOpen: boolean;
    message: string;
    severity: NotificationSeverity;
    groupKey: string | null;
};

export type UiSliceState = {
    notification: UiNotificationState;
};

export type ShowNotificationPayload = {
    message: string;
    severity?: NotificationSeverity;
    groupKey?: string;
};
