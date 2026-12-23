import { CircularProgress, Typography } from '@mui/material';

import { LOADING_STATE } from './LoadingState.constants';
import { StyledLoadingRoot } from './LoadingState.styles';
import type { LoadingStateProps } from './LoadingState.types';

/**
 * Accessible loading spinner with optional status message.
 */
export const LoadingState = ({
    message = LOADING_STATE.DEFAULT_MESSAGE,
    isFullHeight = false,
}: LoadingStateProps) => (
    <StyledLoadingRoot
        isFullHeight={isFullHeight}
        role="status"
        aria-live="polite"
    >
        <CircularProgress
            color="primary"
            size={36}
            aria-label={message || LOADING_STATE.DEFAULT_MESSAGE}
        />
        {message && (
            <Typography variant="body2" color="text.secondary">
                {message}
            </Typography>
        )}
    </StyledLoadingRoot>
);
