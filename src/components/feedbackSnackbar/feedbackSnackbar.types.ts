import type { NotificationSeverity } from '@store/slices';

export interface FeedbackSnackbarProps {
    open?: boolean;
    message?: string;
    severity?: NotificationSeverity;
    onClose?: () => void;
}
