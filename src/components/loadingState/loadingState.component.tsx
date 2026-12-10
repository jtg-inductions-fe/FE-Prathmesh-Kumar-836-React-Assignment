import { CircularProgress, Typography } from '@mui/material';

import { LOADING_STATE_TEXT } from './loadingState.constants';
import { LoadingRoot } from './loadingState.styles';
import type { LoadingStateProps } from './loadingState.types';

/**
 * Accessible loading spinner with optional status message.
 */
export const LoadingState = ({
    message = LOADING_STATE_TEXT.DEFAULT_MESSAGE,
    fullHeight = false,
}: LoadingStateProps) => (
    <LoadingRoot fullHeight={fullHeight} role="status" aria-live="polite">
        <CircularProgress color="primary" size={36} />
        {message && (
            <Typography variant="body2" color="text.secondary">
                {message}
            </Typography>
        )}
    </LoadingRoot>
);
