import {
    Card,
    CardMedia,
    type CardMediaProps,
    Stack,
    Typography,
    type TypographyProps,
} from '@mui/material';
import { styled } from '@mui/material/styles';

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
    const { spacing } = theme;
    return {
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: spacing(1.5),
    };
});

export const StyledCartItemTitleRow = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        flexDirection: 'row',
        alignItems: 'center',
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
    const { spacing } = theme;
    return {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: spacing(1.5),
        marginTop: spacing(0.5),
    };
});
