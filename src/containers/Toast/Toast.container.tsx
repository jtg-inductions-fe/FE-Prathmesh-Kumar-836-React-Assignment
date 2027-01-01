import { Toast } from '@components';
import { useAppDispatch, useAppSelector } from '@hooks';
import { hideNotification } from '@slices';

export const ToastContainer = () => {
    // Hooks
    const dispatch = useAppDispatch();
    const { id, isOpen, message, severity } = useAppSelector(
        (state) => state.ui.notification,
    );

    // Handlers
    const handleClose = () => {
        dispatch(hideNotification());
    };

    return (
        <Toast
            notificationKey={id}
            isOpen={isOpen}
            message={message}
            severity={severity}
            handleClose={handleClose}
        />
    );
};
