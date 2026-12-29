import { Button, Typography } from '@mui/material';

import {
    StyledStatusActions,
    StyledStatusCard,
    StyledStatusIconBadge,
    StyledStatusPageWrapper,
} from './StatusPage.styles';
import type { StatusPageProps } from './StatusPage.types';

/**
 * Shared centered status page used for Not Found and Route Error fallbacks.
 */
export const StatusPage = ({
    code,
    title,
    description,
    icon,
    primaryActionLabel,
    handlePrimaryAction,
    secondaryActionLabel,
    handleSecondaryAction,
}: StatusPageProps) => (
    <StyledStatusPageWrapper component="main">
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
    </StyledStatusPageWrapper>
);
