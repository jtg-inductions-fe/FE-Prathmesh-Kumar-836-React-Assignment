import InboxOutlinedIcon from '@mui/icons-material/InboxOutlined';
import { Button, Typography } from '@mui/material';

import { EMPTY_STATE } from './emptyState.constants';
import { EmptyIconWrapper, EmptyRoot } from './emptyState.styles';
import type { EmptyStateProps } from './emptyState.types';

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
    <EmptyRoot>
        <EmptyIconWrapper>
            {icon ?? <InboxOutlinedIcon fontSize="medium" />}
        </EmptyIconWrapper>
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
    </EmptyRoot>
);
