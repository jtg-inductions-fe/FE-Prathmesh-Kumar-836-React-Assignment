import { Snackbar } from '@mui/material';

import { FEEDBACK_SNACKBAR_CONFIG } from './FeedbackSnackbar.constants';
import { StyledFeedbackAlert } from './FeedbackSnackbar.styles';
import type { FeedbackSnackbarProps } from './FeedbackSnackbar.types';

/**
 * Reusable toast notification.
 */
export const FeedbackSnackbar = ({
    isOpen,
    message,
    severity,
    onClose,
}: FeedbackSnackbarProps) => (
    <Snackbar
        open={isOpen}
        autoHideDuration={FEEDBACK_SNACKBAR_CONFIG.AUTO_HIDE_DURATION_MS}
        onClose={onClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
    >
        <StyledFeedbackAlert
            onClose={onClose}
            severity={severity}
            variant="filled"
        >
            {message}
        </StyledFeedbackAlert>
    </Snackbar>
);
