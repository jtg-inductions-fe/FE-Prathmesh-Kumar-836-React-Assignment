import type { NotificationSeverity } from '@store';

export type ToastProps = {
    notificationKey?: number | string;
    isOpen?: boolean;
    message?: string;
    severity?: NotificationSeverity;
    onClose?: () => void;
};
