import type { NotificationSeverity } from '@models';

export type FeedbackSnackbarProps = {
    notificationKey?: number | string;
    isOpen?: boolean;
    message?: string;
    severity?: NotificationSeverity;
    onClose?: () => void;
};
