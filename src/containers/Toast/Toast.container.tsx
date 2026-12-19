import { Toast } from '@components';
import { hideNotification, useAppDispatch, useAppSelector } from '@store';

export const ToastContainer = () => {
    const dispatch = useAppDispatch();
    const { id, isOpen, message, severity } = useAppSelector(
        (state) => state.ui.notification,
    );

    return (
        <Toast
            notificationKey={id}
            isOpen={isOpen}
            message={message}
            severity={severity}
            onClose={() => dispatch(hideNotification())}
        />
    );
};
