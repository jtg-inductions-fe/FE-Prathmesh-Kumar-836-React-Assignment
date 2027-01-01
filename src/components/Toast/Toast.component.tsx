import { Snackbar } from '@mui/material';

import { TOAST_CONFIG } from './Toast.constants';
import { StyledToastAlert } from './Toast.styles';
import type { ToastProps } from './Toast.types';

/**
 * Reusable toast notification.
 */
export const Toast = ({
    notificationKey,
    isOpen,
    message,
    severity = 'info',
    handleClose,
}: ToastProps) => (
    <Snackbar
        key={notificationKey}
        open={isOpen}
        autoHideDuration={TOAST_CONFIG.AUTO_HIDE_DURATION_MS}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
    >
        <StyledToastAlert
            onClose={handleClose}
            severity={severity}
            role={
                severity === 'error' || severity === 'warning'
                    ? 'alert'
                    : 'status'
            }
            variant="filled"
        >
            {message}
        </StyledToastAlert>
    </Snackbar>
);
