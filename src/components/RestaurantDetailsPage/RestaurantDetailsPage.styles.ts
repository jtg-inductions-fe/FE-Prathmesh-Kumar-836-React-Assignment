import {
    Button,
    type ButtonProps,
    Paper,
    Stack,
    Tab,
    tabClasses,
    Tabs,
    Typography,
} from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledDetailsRoot = styled(Stack, {
    shouldForwardProp: (prop) => prop !== 'hasMobileCartBar',
})<{ hasMobileCartBar?: boolean }>(({ theme, hasMobileCartBar }) => {
    const { spacing, breakpoints } = theme;
    return {
        gap: spacing(3),
        paddingBottom: hasMobileCartBar ? spacing(16) : 0,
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

export const StyledTabsContainer = styled(Paper)(({ theme }) => {
    const { palette } = theme;
    return {
        borderRadius: 0,
        borderBottom: `1px solid ${palette.divider}`,
        backgroundColor: 'transparent',
    };
});

export const StyledCategoryTabs = styled(Tabs)(({ theme }) => {
    const { typography } = theme;
    return {
        minHeight: typography.pxToRem(44),
    };
});

export const StyledCategoryTab = styled(Tab)(({ theme }) => {
    const { spacing, typography, breakpoints } = theme;
    return {
        paddingInline: spacing(2.5),
        fontSize: typography.pxToRem(13),
        [breakpoints.up('sm')]: {
            paddingInline: spacing(3.5),
            fontSize: typography.pxToRem(14),
        },
        [`&.${tabClasses.selected}`]: {
            fontWeight: typography.fontWeightBold,
        },
    };
});

export const StyledMenuGrid = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: spacing(3),
        [breakpoints.up('sm')]: {
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: spacing(3.5),
        },
        [breakpoints.up('md')]: {
            gap: spacing(4.5),
        },
    };
});

export const StyledMobileCartBar = styled(Paper)(({ theme }) => {
    const { palette, breakpoints, shadows, zIndex } = theme;
    return {
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: zIndex.appBar,
        borderRadius: 0,
        backgroundColor: palette.primary.main,
        boxShadow: shadows[6],
        [breakpoints.up('sm')]: {
            display: 'none',
        },
    };
});

export const StyledMobileCartButton = styled(Button)(({ theme }) => {
    const { palette, spacing, typography } = theme;
    return {
        width: '100%',
        justifyContent: 'space-between',
        borderRadius: 0,
        padding: spacing(3, 4),
        color: palette.primary.contrastText,
        fontSize: typography.pxToRem(15),
        fontWeight: typography.fontWeightBold,
        '&:hover': {
            backgroundColor: palette.primary.dark,
        },
    };
}) as <C extends React.ElementType>(
    props: ButtonProps<C, { component?: C }>,
) => React.ReactElement;

export const StyledMobileCartLabel = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing(2),
    };
});

export const StyledMobileCartText = styled(Typography)(() => ({
    color: 'inherit',
    fontWeight: 'inherit',
    fontSize: 'inherit',
}));
