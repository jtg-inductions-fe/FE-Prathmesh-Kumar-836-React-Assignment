import { Stack, TextField } from '@mui/material';
import { styled } from '@mui/material/styles';

import { LAYOUT } from '@constants';

export const StyledDiscoveryRoot = styled(Stack)(({ theme: { spacing } }) => ({
    gap: spacing(5),
}));

export const StyledDiscoveryToolbar = styled(Stack)(
    ({ theme: { spacing, breakpoints } }) => ({
        gap: spacing(3),
        [breakpoints.up('md')]: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        },
    }),
);

export const StyledSearchField = styled(TextField)(
    ({ theme: { palette, typography, breakpoints } }) => ({
        width: '100%',
        [breakpoints.up('md')]: {
            maxWidth: typography.pxToRem(380),
        },
        '& .MuiOutlinedInput-root': {
            borderRadius: LAYOUT.borderRadius.md,
            backgroundColor: palette.background.paper,
        },
    }),
);

export const StyledRestaurantGrid = styled(Stack)(
    ({ theme: { spacing, breakpoints } }) => ({
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: spacing(4),
        [breakpoints.up('sm')]: {
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
        },
        [breakpoints.up('md')]: {
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: spacing(6),
        },
    }),
);
