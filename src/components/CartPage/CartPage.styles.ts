import {
    Button,
    Card,
    CardMedia,
    type CardMediaProps,
    IconButton,
    Paper,
    Stack,
    Typography,
    type TypographyProps,
} from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

import { LAYOUT } from '@constants';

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
    const { spacing, breakpoints, mixins } = theme;
    return {
        alignItems: 'flex-start',
        gap: spacing(2),
        [breakpoints.up('sm')]: {
            ...mixins.flexBetween(),
            flexDirection: 'row',
            alignItems: 'center',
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

export const StyledCartItemCard = styled(Card)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: spacing(2),
        padding: spacing(2.5),
        [breakpoints.up('sm')]: {
            gap: spacing(3),
            padding: spacing(3),
        },
    };
});

export const StyledCartItemMedia = styled(CardMedia)<CardMediaProps<'img'>>(({
    theme,
}) => {
    const { palette, typography, breakpoints, shape } = theme;
    return {
        width: typography.pxToRem(72),
        height: typography.pxToRem(72),
        borderRadius: shape.md,
        objectFit: 'cover',
        flexShrink: 0,
        backgroundColor: palette.background.default,
        [breakpoints.up('sm')]: {
            width: typography.pxToRem(88),
            height: typography.pxToRem(88),
        },
        [breakpoints.up('md')]: {
            width: typography.pxToRem(96),
            height: typography.pxToRem(96),
        },
    };
});

export const StyledCartItemBody = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        flex: 1,
        minWidth: 0,
        gap: spacing(1),
    };
});

export const StyledCartItemTop = styled(Stack)(({ theme }) => {
    const { spacing, mixins } = theme;
    return {
        ...mixins.flexBetween(),
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: spacing(1.5),
    };
});

export const StyledCartItemTitleRow = styled(Stack)(({ theme }) => {
    const { spacing, mixins } = theme;
    return {
        ...mixins.flexAlignCenter(),
        flexDirection: 'row',
        gap: spacing(1),
        minWidth: 0,
    };
});

export const StyledCartItemTitle = styled(Typography)<TypographyProps<'h2'>>(({
    theme,
}) => {
    const { typography, mixins } = theme;
    return {
        ...mixins.lineClamp(1),
        fontWeight: typography.fontWeightBold,
    };
});

export const StyledCartItemFooter = styled(Stack)(({ theme }) => {
    const { spacing, mixins } = theme;
    return {
        ...mixins.flexBetween(),
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing(1.5),
        marginTop: spacing(0.5),
    };
});

export const StyledQuantityStepper = styled(Stack)(({ theme }) => {
    const { palette, spacing, shape } = theme;
    return {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: shape.sm,
        border: `1px solid ${palette.primary.main}`,
        backgroundColor: alpha(palette.primary.main, 0.08),
        paddingInline: spacing(0.5),
    };
});

export const StyledStepperButton = styled(IconButton)(({ theme }) => {
    const { palette } = theme;
    return {
        color: palette.primary.main,
    };
});

export const StyledQuantityText = styled(Typography)(({ theme }) => {
    const { palette, spacing, typography } = theme;
    return {
        fontWeight: typography.fontWeightBold,
        color: palette.primary.dark,
        paddingInline: spacing(1.5),
    };
});

export const StyledSummaryCard = styled(Card)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        display: 'flex',
        flexDirection: 'column',
        gap: spacing(2.5),
        padding: spacing(3),
        [breakpoints.up('md')]: {
            padding: spacing(3.5),
            position: 'sticky',
            top: `calc(${LAYOUT.HEADER_HEIGHT.DESKTOP} + ${spacing(3)})`,
        },
    };
});

export const StyledSummaryRow = styled(Stack)(({ theme }) => {
    const { spacing, mixins } = theme;
    return {
        ...mixins.flexBetween(),
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: spacing(2),
    };
});

export const StyledSummaryLabelGroup = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        gap: spacing(0.25),
    };
});

export const StyledSummaryActions = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        gap: spacing(1.5),
        marginTop: spacing(0.5),
        [breakpoints.up('sm')]: {
            flexDirection: 'row-reverse',
        },
        [breakpoints.up('md')]: {
            flexDirection: 'column',
        },
    };
});

export const StyledActionLinkButton = styled(Button)(
    () => ({}),
) as typeof Button;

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
    const { spacing, mixins } = theme;
    return {
        ...mixins.flexBetween(),
        flexDirection: 'row',
        gap: spacing(2),
        padding: spacing(2, 3),
    };
});

export const StyledMobileTotalGroup = styled(Stack)(() => ({
    minWidth: 0,
}));
