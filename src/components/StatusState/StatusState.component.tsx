import { Button, Typography } from '@mui/material';

import {
    StyledStatusActions,
    StyledStatusCard,
    StyledStatusIconBadge,
    StyledStatusRoot,
} from './StatusState.styles';
import type { StatusStateProps } from './StatusState.types';

/**
 * Reusable centered status card for fallback, empty-route, and error states.
 */
export const StatusState = ({
    code,
    title,
    description,
    icon,
    primaryActionLabel,
    handlePrimaryAction,
    secondaryActionLabel,
    handleSecondaryAction,
}: StatusStateProps) => (
    <StyledStatusRoot component="main">
        <StyledStatusCard elevation={0}>
            <StyledStatusIconBadge>{icon}</StyledStatusIconBadge>
            {code && (
                <Typography variant="overline" color="primary">
                    {code}
                </Typography>
            )}
            <Typography variant="h2" component="h1">
                {title}
            </Typography>
            <Typography variant="body1" color="text.secondary">
                {description}
            </Typography>
            <StyledStatusActions>
                <Button variant="contained" onClick={handlePrimaryAction}>
                    {primaryActionLabel}
                </Button>
                {secondaryActionLabel && handleSecondaryAction && (
                    <Button variant="outlined" onClick={handleSecondaryAction}>
                        {secondaryActionLabel}
                    </Button>
                )}
            </StyledStatusActions>
        </StyledStatusCard>
    </StyledStatusRoot>
);
