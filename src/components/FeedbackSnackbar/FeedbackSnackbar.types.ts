import type { NotificationSeverity } from '@store';

export type FeedbackSnackbarProps = {
    notificationKey?: number | string;
    isOpen?: boolean;
    message?: string;
    severity?: NotificationSeverity;
    onClose?: () => void;
};
