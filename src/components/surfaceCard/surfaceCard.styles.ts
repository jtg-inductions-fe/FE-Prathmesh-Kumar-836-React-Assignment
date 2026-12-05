import { Paper } from '@mui/material';
import { styled } from '@mui/material/styles';

import { COLORS, LAYOUT } from '@constant';

export const StyledSurfaceCard = styled(Paper)(({ theme }) => ({
    padding: theme.spacing(4),
    borderRadius: `${LAYOUT.BORDER_RADIUS.LG}px`,
    border: `1px solid ${COLORS.DIVIDER}`,
    backgroundColor: theme.palette.background.paper,
    boxShadow:
        '0 1px 3px rgba(16, 24, 40, 0.06), 0 1px 2px rgba(16, 24, 40, 0.04)',
    [theme.breakpoints.up('md')]: {
        padding: theme.spacing(6),
    },
}));
