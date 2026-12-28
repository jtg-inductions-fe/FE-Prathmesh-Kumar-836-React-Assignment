import { Stack } from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledOrdersRoot = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints, typography } = theme;
    return {
        width: '100%',
        maxWidth: typography.pxToRem(960),
        marginInline: 'auto',
        gap: spacing(3),
        [breakpoints.up('sm')]: {
            gap: spacing(4),
        },
        [breakpoints.up('md')]: {
            gap: spacing(5),
        },
    };
});

export const StyledOrdersHeader = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        alignItems: 'center',
        textAlign: 'center',
        gap: spacing(0.75),
    };
});

export const StyledOrdersList = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        gap: spacing(2),
        [breakpoints.up('sm')]: {
            gap: spacing(2.5),
        },
    };
});
