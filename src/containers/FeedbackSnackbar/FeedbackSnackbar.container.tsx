import { FeedbackSnackbar } from '@components';
import { hideNotification, useAppDispatch, useAppSelector } from '@store';

export const FeedbackSnackbarContainer = () => {
    const dispatch = useAppDispatch();
    const notification = useAppSelector((state) => state.ui.notification);

    return (
        <FeedbackSnackbar
            notificationKey={notification.id}
            isOpen={notification.isOpen}
            message={notification.message}
            severity={notification.severity}
            onClose={() => dispatch(hideNotification())}
        />
    );
};
