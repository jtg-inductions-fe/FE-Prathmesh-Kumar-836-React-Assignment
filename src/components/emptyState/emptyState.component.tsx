import InboxOutlinedIcon from '@mui/icons-material/InboxOutlined';
import { Button, Typography } from '@mui/material';

import { EMPTY_STATE_TEXT } from './emptyState.constants';
import { EmptyIconWrapper, EmptyRoot } from './emptyState.styles';
import type { EmptyStateProps } from './emptyState.types';

/**
 * Reusable empty state card with icon, message, and optional action button.
 */
export const EmptyState = ({
    title = EMPTY_STATE_TEXT.DEFAULT_TITLE,
    description,
    icon,
    actionLabel,
    onAction,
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
        {actionLabel && onAction && (
            <Button variant="contained" onClick={onAction}>
                {actionLabel}
            </Button>
        )}
    </EmptyRoot>
);
