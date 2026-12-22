import { Toast } from '@components';
import { useAppDispatch, useAppSelector } from '@hooks';
import { hideNotification } from '@slices';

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
