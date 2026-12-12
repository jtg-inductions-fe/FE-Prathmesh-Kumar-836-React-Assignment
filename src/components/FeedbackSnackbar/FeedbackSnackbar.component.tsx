import { Snackbar } from '@mui/material';

import { FEEDBACK_SNACKBAR_CONFIG } from './FeedbackSnackbar.constants';
import { StyledFeedbackAlert } from './FeedbackSnackbar.styles';
import type { FeedbackSnackbarProps } from './FeedbackSnackbar.types';

/**
 * Reusable toast notification.
 */
export const FeedbackSnackbar = ({
    notificationKey,
    isOpen,
    message,
    severity = 'info',
    onClose,
}: FeedbackSnackbarProps) => (
    <Snackbar
        key={notificationKey}
        open={isOpen}
        autoHideDuration={FEEDBACK_SNACKBAR_CONFIG.AUTO_HIDE_DURATION_MS}
        onClose={onClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
    >
        <StyledFeedbackAlert
            onClose={onClose}
            severity={severity}
            role={
                severity === 'error' || severity === 'warning'
                    ? 'alert'
                    : 'status'
            }
            variant="filled"
        >
            {message}
        </StyledFeedbackAlert>
    </Snackbar>
);
