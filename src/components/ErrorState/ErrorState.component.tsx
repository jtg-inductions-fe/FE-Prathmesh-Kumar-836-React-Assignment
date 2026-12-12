import { AlertTitle, Button } from '@mui/material';

import { ERROR_STATE } from './ErrorState.constants';
import { StyledErrorAlert } from './ErrorState.styles';
import type { ErrorStateProps } from './ErrorState.types';

/**
 * Reusable error alert with optional retry action.
 */
export const ErrorState = ({
    title = ERROR_STATE.DEFAULT_TITLE,
    message,
    retryLabel = ERROR_STATE.RETRY_LABEL,
    onRetry,
}: ErrorStateProps) => (
    <StyledErrorAlert
        role="alert"
        severity="error"
        action={
            onRetry ? (
                <Button color="error" size="small" onClick={onRetry}>
                    {retryLabel}
                </Button>
            ) : undefined
        }
    >
        <AlertTitle>{title}</AlertTitle>
        {message}
    </StyledErrorAlert>
);
