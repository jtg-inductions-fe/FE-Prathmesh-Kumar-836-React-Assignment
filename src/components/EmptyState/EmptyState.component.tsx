import InboxOutlinedIcon from '@mui/icons-material/InboxOutlined';
import { Button, Typography } from '@mui/material';

import { EMPTY_STATE } from './EmptyState.constants';
import { StyledEmptyIconWrapper, StyledEmptyRoot } from './EmptyState.styles';
import type { EmptyStateProps } from './EmptyState.types';

/**
 * Reusable empty state card with icon, message, and optional action button.
 */
export const EmptyState = ({
    title = EMPTY_STATE.DEFAULT_TITLE,
    description,
    icon,
    actionLabel,
    handleAction,
}: EmptyStateProps) => (
    <StyledEmptyRoot elevation={0}>
        {icon && (
            <StyledEmptyIconWrapper>
                <InboxOutlinedIcon fontSize="medium" />
            </StyledEmptyIconWrapper>
        )}
        <Typography variant="h4" component="h2">
            {title}
        </Typography>
        {description && (
            <Typography variant="body2" color="text.secondary">
                {description}
            </Typography>
        )}
        {actionLabel && handleAction && (
            <Button variant="contained" onClick={handleAction}>
                {actionLabel}
            </Button>
        )}
    </StyledEmptyRoot>
);
