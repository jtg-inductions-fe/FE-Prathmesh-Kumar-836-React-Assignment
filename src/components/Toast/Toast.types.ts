import type { NotificationSeverity } from '@slices';

export type ToastProps = {
    notificationKey?: number | string;
    isOpen: boolean;
    message: string;
    severity?: NotificationSeverity;
    handleClose: () => void;
};
