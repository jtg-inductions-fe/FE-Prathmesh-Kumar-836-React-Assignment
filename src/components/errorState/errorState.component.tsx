import { AlertTitle, Button } from '@mui/material';

import { ERROR_STATE_TEXT } from './errorState.constants';
import { ErrorRoot, StyledErrorAlert } from './errorState.styles';
import type { ErrorStateProps } from './errorState.types';

/**
 * Reusable error alert with optional retry action.
 */
export const ErrorState = ({
    title = ERROR_STATE_TEXT.DEFAULT_TITLE,
    message,
    retryLabel = ERROR_STATE_TEXT.RETRY_LABEL,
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
