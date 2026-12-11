import { AlertTitle, Button } from '@mui/material';

import { ERROR_STATE } from './ErrorState.constants';
import { ErrorRoot, StyledErrorAlert } from './ErrorState.styles';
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
    <ErrorRoot role="alert">
        <StyledErrorAlert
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
    </ErrorRoot>
);
