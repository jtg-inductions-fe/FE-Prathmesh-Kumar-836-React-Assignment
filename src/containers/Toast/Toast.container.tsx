import { Toast } from '@components';
import { hideNotification, useAppDispatch, useAppSelector } from '@store';

export const ToastContainer = () => {
    const dispatch = useAppDispatch();
    const notification = useAppSelector((state) => state.ui.notification);

    return (
        <Toast
            notificationKey={notification.id}
            isOpen={notification.isOpen}
            message={notification.message}
            severity={notification.severity}
            onClose={() => dispatch(hideNotification())}
        />
    );
};
