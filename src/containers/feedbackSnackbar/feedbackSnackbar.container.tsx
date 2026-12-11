import { FeedbackSnackbar } from '@components';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { hideNotification } from '@store/slices';

export const FeedbackSnackbarContainer = () => {
    const dispatch = useAppDispatch();
    const notification = useAppSelector((state) => state.ui.notification);

    return (
        <FeedbackSnackbar
            isOpen={notification.isOpen}
            message={notification.message}
            severity={notification.severity}
            onClose={() => dispatch(hideNotification())}
        />
    );
};
