import type { NotificationSeverity } from '@store';

export type FeedbackSnackbarProps = {
    isOpen?: boolean;
    message?: string;
    severity?: NotificationSeverity;
    onClose?: () => void;
};
