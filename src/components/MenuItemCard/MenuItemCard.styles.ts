import {
    Button,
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

import { LAYOUT } from '@constants';

export const StyledMenuItemCard = styled(Card)(
    ({ theme: { spacing, breakpoints } }) => ({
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
    }),
);

export const StyledMenuItemMain = styled(Stack)(
    ({ theme: { spacing, breakpoints } }) => ({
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
    }),
);

export const StyledMenuItemMedia = styled(CardMedia)<CardMediaProps<'img'>>(
    ({ theme: { palette, typography, breakpoints } }) => ({
        width: typography.pxToRem(88),
        height: typography.pxToRem(88),
        borderRadius: LAYOUT.borderRadius.md,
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
    }),
);

export const StyledMenuItemBody = styled(Stack)(({ theme: { spacing } }) => ({
    flex: 1,
    minWidth: 0,
    gap: spacing(1),
}));

export const StyledMenuItemHeader = styled(Stack)(
    ({ theme: { spacing, mixins } }) => ({
        ...mixins.flexBetween(),
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: spacing(2),
    }),
);

export const StyledMenuItemTitle = styled(Typography)<TypographyProps<'h3'>>(
    ({ theme: { mixins, typography } }) => ({
        ...mixins.lineClamp(2),
        fontWeight: typography.fontWeightBold,
        fontSize: typography.pxToRem(15),
        lineHeight: 1.3,
    }),
);

export const StyledMenuItemDescription = styled(Typography)(
    ({ theme: { mixins } }) => ({
        ...mixins.lineClamp(2),
    }),
);

export const StyledMenuItemMeta = styled(Stack)(
    ({ theme: { spacing, mixins } }) => ({
        ...mixins.flexBetween(),
        flexDirection: 'row',
        gap: spacing(2),
        marginTop: spacing(0.5),
    }),
);

export const StyledMenuItemPrice = styled(Typography)(
    ({ theme: { typography, breakpoints } }) => ({
        fontWeight: typography.fontWeightBold,
        fontSize: typography.pxToRem(15),
        [breakpoints.up('sm')]: {
            fontSize: typography.pxToRem(16),
        },
    }),
);

export const StyledStockChip = styled(Chip, {
    shouldForwardProp: (prop) => prop !== 'inStock',
})<{ inStock: boolean }>(({ theme: { palette, typography }, inStock }) => ({
    height: typography.pxToRem(24),
    fontSize: typography.pxToRem(12),
    fontWeight: typography.fontWeightMedium,
    backgroundColor: inStock
        ? alpha(palette.success.main, 0.14)
        : palette.background.default,
    color: inStock ? palette.success.dark : palette.text.secondary,
}));

export const StyledMenuItemFooter = styled(Stack)(
    ({ theme: { spacing, mixins } }) => ({
        ...mixins.flexBetween(),
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: spacing(2),
    }),
);

export const StyledOwnerActions = styled(Stack)(({ theme: { spacing } }) => ({
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(1),
}));

export const StyledCartActionSlot = styled(Stack)(() => ({
    flex: 1,
}));

export const StyledAddToCartButton = styled(Button)(() => ({
    width: '100%',
}));

export const StyledOutOfStockButton = styled(Button)(
    ({ theme: { palette, spacing } }) => ({
        width: '100%',
        flexDirection: 'column',
        lineHeight: 1.2,
        paddingBlock: spacing(1),
        backgroundColor: alpha(palette.text.disabled, 0.25),
        color: palette.text.secondary,
        '&.Mui-disabled': {
            backgroundColor: alpha(palette.text.disabled, 0.25),
            color: palette.text.secondary,
        },
    }),
);

export const StyledOutOfStockSubtext = styled(Typography)(
    ({ theme: { typography } }) => ({
        fontSize: typography.pxToRem(10),
        lineHeight: 1.2,
    }),
);

export const StyledQuantityStepper = styled(Stack)(
    ({ theme: { palette, spacing } }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderRadius: LAYOUT.borderRadius.sm,
        border: `1px solid ${palette.primary.main}`,
        backgroundColor: alpha(palette.primary.main, 0.08),
        paddingInline: spacing(1),
    }),
);

export const StyledStepperButton = styled(IconButton)(
    ({ theme: { palette } }) => ({
        color: palette.primary.main,
    }),
);

export const StyledQuantityText = styled(Typography)(
    ({ theme: { palette, spacing, typography } }) => ({
        fontWeight: typography.fontWeightBold,
        color: palette.primary.dark,
        paddingInline: spacing(2),
    }),
);

export const StyledStockEditor = styled(Stack)(
    ({ theme: { palette, spacing } }) => ({
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        flex: 1,
        minWidth: 0,
        border: `1px solid ${palette.divider}`,
        borderRadius: LAYOUT.borderRadius.md,
        paddingInline: spacing(0.5),
        minHeight: spacing(9),
        backgroundColor: palette.background.paper,
    }),
);

export const StyledStockInput = styled(TextField)(
    ({ theme: { spacing, typography, breakpoints } }) => ({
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
    }),
);
