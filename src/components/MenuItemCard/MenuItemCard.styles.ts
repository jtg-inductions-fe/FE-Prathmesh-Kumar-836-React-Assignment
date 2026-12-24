import {
    Button,
    buttonClasses,
    Card,
    CardMedia,
    type CardMediaProps,
    Chip,
    IconButton,
    Stack,
    TextField,
    Typography,
    type TypographyProps,
} from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

export const StyledMenuItemCard = styled(Card)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: spacing(2.5),
        gap: spacing(2),
        [breakpoints.up('sm')]: {
            padding: spacing(3),
            gap: spacing(2.5),
        },
    };
});

export const StyledMenuItemMain = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: spacing(2.5),
        [breakpoints.up('sm')]: {
            flexDirection: 'column',
            alignItems: 'stretch',
            gap: spacing(2.5),
        },
        [breakpoints.up('md')]: {
            flexDirection: 'row',
            alignItems: 'flex-start',
            gap: spacing(3),
        },
    };
});

export const StyledMenuItemMedia = styled(CardMedia)<CardMediaProps<'img'>>(({
    theme,
}) => {
    const { palette, typography, breakpoints, shape } = theme;
    return {
        width: typography.pxToRem(88),
        height: typography.pxToRem(88),
        borderRadius: shape.md,
        objectFit: 'cover',
        flexShrink: 0,
        backgroundColor: palette.background.default,
        [breakpoints.up('sm')]: {
            width: '100%',
            height: typography.pxToRem(132),
        },
        [breakpoints.up('md')]: {
            width: typography.pxToRem(108),
            height: typography.pxToRem(108),
        },
    };
});

export const StyledMenuItemBody = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        flex: 1,
        minWidth: 0,
        gap: spacing(1),
    };
});

export const StyledMenuItemHeader = styled(Stack)(({ theme }) => {
    const { spacing, mixins } = theme;
    return {
        ...mixins.flexBetween(),
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: spacing(2),
    };
});

export const StyledMenuItemTitle = styled(Typography)<TypographyProps<'h3'>>(({
    theme,
}) => {
    const { mixins, typography } = theme;
    return {
        ...mixins.lineClamp(2),
        fontWeight: typography.fontWeightBold,
        fontSize: typography.pxToRem(15),
        lineHeight: 1.3,
    };
});

export const StyledMenuItemDescription = styled(Typography)(({ theme }) => {
    const { mixins } = theme;
    return {
        ...mixins.lineClamp(2),
    };
});

export const StyledMenuItemMeta = styled(Stack)(({ theme }) => {
    const { spacing, mixins } = theme;
    return {
        ...mixins.flexBetween(),
        flexDirection: 'row',
        gap: spacing(2),
        marginTop: spacing(0.5),
    };
});

export const StyledMenuItemPrice = styled(Typography)(({ theme }) => {
    const { typography, breakpoints } = theme;
    return {
        fontWeight: typography.fontWeightBold,
        fontSize: typography.pxToRem(15),
        [breakpoints.up('sm')]: {
            fontSize: typography.pxToRem(16),
        },
    };
});

export const StyledStockChip = styled(Chip, {
    shouldForwardProp: (prop) => prop !== 'inStock',
})<{ inStock: boolean }>(({ theme, inStock }) => {
    const { palette, typography } = theme;
    return {
        height: typography.pxToRem(24),
        fontSize: typography.pxToRem(12),
        fontWeight: typography.fontWeightMedium,
        backgroundColor: inStock
            ? alpha(palette.success.main, 0.14)
            : palette.background.default,
        color: inStock ? palette.success.dark : palette.text.secondary,
    };
});

export const StyledMenuItemFooter = styled(Stack)(({ theme }) => {
    const { spacing, mixins } = theme;
    return {
        ...mixins.flexBetween(),
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: spacing(2),
    };
});

export const StyledOwnerActions = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing(1),
    };
});

export const StyledCartActionSlot = styled(Stack)(() => ({
    flex: 1,
}));

export const StyledAddToCartButton = styled(Button)(() => ({
    width: '100%',
}));

export const StyledOutOfStockButton = styled(Button)(({ theme }) => {
    const { palette, spacing } = theme;
    return {
        width: '100%',
        flexDirection: 'column',
        lineHeight: 1.2,
        paddingBlock: spacing(1),
        backgroundColor: alpha(palette.text.disabled, 0.25),
        color: palette.text.secondary,
        [`&.${buttonClasses.disabled}`]: {
            backgroundColor: alpha(palette.text.disabled, 0.25),
            color: palette.text.secondary,
        },
    };
});

export const StyledOutOfStockSubtext = styled(Typography)(({ theme }) => {
    const { typography } = theme;
    return {
        fontSize: typography.pxToRem(10),
        lineHeight: 1.2,
    };
});

export const StyledQuantityStepper = styled(Stack)(({ theme }) => {
    const { palette, spacing, shape } = theme;
    return {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderRadius: shape.sm,
        border: `1px solid ${palette.primary.main}`,
        backgroundColor: alpha(palette.primary.main, 0.08),
        paddingInline: spacing(1),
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
        paddingInline: spacing(2),
    };
});

export const StyledStockEditor = styled(Stack)(({ theme }) => {
    const { palette, spacing, shape } = theme;
    return {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        flex: 1,
        minWidth: 0,
        border: `1px solid ${palette.divider}`,
        borderRadius: shape.md,
        paddingInline: spacing(0.5),
        minHeight: spacing(9),
        backgroundColor: palette.background.paper,
    };
});

export const StyledStockInput = styled(TextField)(({ theme }) => {
    const { spacing, typography, breakpoints } = theme;
    return {
        width: spacing(10),
        [breakpoints.up('md')]: {
            width: spacing(12),
        },
        '& input': {
            textAlign: 'center',
            fontWeight: typography.fontWeightBold,
            fontSize: typography.body2.fontSize,
            paddingBlock: spacing(1),
            paddingInline: 0,
            MozAppearance: 'textfield',
        },
        '& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button':
            {
                WebkitAppearance: 'none',
                margin: 0,
            },
    };
});
