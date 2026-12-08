import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';

import { COLORS, LAYOUT } from '@constant';

export const EmptyRoot = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    gap: theme.spacing(2),
    padding: theme.spacing(8),
    borderRadius: `${LAYOUT.BORDER_RADIUS.LG}px`,
    border: `1px dashed ${COLORS.DIVIDER}`,
    backgroundColor: theme.palette.background.paper,
}));

export const EmptyIconWrapper = styled(Box)(({ theme }) => ({
    width: 48,
    height: 48,
    borderRadius: LAYOUT.BORDER_RADIUS.PILL,
    backgroundColor: COLORS.BACKGROUND.SUBTLE,
    color: theme.palette.text.secondary,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing(1),
}));
