import type { NotificationSeverity } from '@store/slices';

export type FeedbackSnackbarProps = {
    isOpen?: boolean;
    message?: string;
    severity?: NotificationSeverity;
    onClose?: () => void;
};
