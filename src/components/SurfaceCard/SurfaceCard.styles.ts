import { Paper } from '@mui/material';
import { styled } from '@mui/material/styles';

import { COLORS, LAYOUT } from '@constants';

export const StyledSurfaceCard = styled(Paper)(
    ({ theme: { spacing, palette, breakpoints } }) => ({
        padding: spacing(4),
        borderRadius: LAYOUT.borderRadius.lg,
        border: `1px solid ${COLORS.DIVIDER}`,
        backgroundColor: palette.background.paper,
        boxShadow:
            '0 1px 3px rgba(16, 24, 40, 0.06), 0 1px 2px rgba(16, 24, 40, 0.04)',
        [breakpoints.up('md')]: {
            padding: spacing(6),
        },
    }),
);
