import { Button, Paper, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledCartRoot = styled(Stack, {
    shouldForwardProp: (prop) => prop !== 'hasMobileCheckoutBar',
})<{ hasMobileCheckoutBar?: boolean }>(({ theme, hasMobileCheckoutBar }) => {
    const { spacing, breakpoints } = theme;
    return {
        gap: spacing(3),
        paddingBottom: hasMobileCheckoutBar ? spacing(16) : 0,
        [breakpoints.up('sm')]: {
            gap: spacing(4),
            paddingBottom: 0,
        },
        [breakpoints.up('md')]: {
            gap: spacing(5),
        },
    };
});

export const StyledBackButton = styled(Button)(({ theme }) => {
    const { palette } = theme;
    return {
        alignSelf: 'flex-start',
        color: palette.text.secondary,
        '&:hover': {
            color: palette.text.primary,
        },
    };
}) as typeof Button;

export const StyledCartHeader = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        display: 'flex',
        alignItems: 'flex-start',
        gap: spacing(2),
        [breakpoints.up('sm')]: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        },
    };
});

export const StyledCartHeadingGroup = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        gap: spacing(0.5),
    };
});

export const StyledCartContentGrid = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: spacing(3),
        alignItems: 'start',
        [breakpoints.up('sm')]: {
            gap: spacing(3.5),
        },
        [breakpoints.up('md')]: {
            gridTemplateColumns: 'minmax(0, 1.6fr) minmax(320px, 1fr)',
            gap: spacing(4),
        },
    };
});

export const StyledCartList = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        gap: spacing(2.5),
    };
});

export const StyledMobileCheckoutBar = styled(Paper)(({ theme }) => {
    const { palette, breakpoints, shadows, zIndex } = theme;
    return {
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: zIndex.appBar,
        borderRadius: 0,
        borderTop: `1px solid ${palette.divider}`,
        backgroundColor: palette.background.paper,
        boxShadow: shadows[6],
        [breakpoints.up('sm')]: {
            display: 'none',
        },
    };
});

export const StyledMobileCheckoutContent = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: spacing(2),
        padding: spacing(2, 3),
    };
});

export const StyledMobileTotalGroup = styled(Stack)(() => ({
    minWidth: 0,
}));
