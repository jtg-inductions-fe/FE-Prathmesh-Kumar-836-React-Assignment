import { Snackbar } from '@mui/material';

import { useAppDispatch, useAppSelector } from '@store/hooks';
import { hideNotification } from '@store/slices';

import { FEEDBACK_SNACKBAR_CONFIG } from './feedbackSnackbar.constants';
import { StyledFeedbackAlert } from './feedbackSnackbar.styles';
import type { FeedbackSnackbarProps } from './feedbackSnackbar.types';

/**
 * Global toast notification wired to uiSlice (or controlled via props).
 */
export const FeedbackSnackbar = ({
    open,
    message,
    severity,
    onClose,
}: FeedbackSnackbarProps) => {
    const dispatch = useAppDispatch();
    const notification = useAppSelector((state) => state.ui.notification);

    const isOpen = open ?? notification.open;
    const text = message ?? notification.message;
    const level = severity ?? notification.severity;

    const handleClose = () => {
        if (onClose) {
            onClose();
        } else {
            dispatch(hideNotification());
        }
    };

    return (
        <Snackbar
            open={isOpen}
            autoHideDuration={FEEDBACK_SNACKBAR_CONFIG.AUTO_HIDE_DURATION_MS}
            onClose={handleClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
            <StyledFeedbackAlert
                onClose={handleClose}
                severity={level}
                variant="filled"
            >
                {text}
            </StyledFeedbackAlert>
        </Snackbar>
    );
};
