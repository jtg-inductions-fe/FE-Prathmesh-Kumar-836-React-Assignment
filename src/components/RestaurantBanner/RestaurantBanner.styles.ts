import StarRoundedIcon from '@mui/icons-material/StarRounded';
import {
    Card,
    CardMedia,
    type CardMediaProps,
    Paper,
    Stack,
    Typography,
    type TypographyProps,
} from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledBannerCard = styled(Card)(() => ({
    overflow: 'hidden',
}));

export const StyledBannerMedia = styled(CardMedia)<CardMediaProps<'img'>>(({
    theme,
}) => {
    const { palette, typography, breakpoints } = theme;
    return {
        width: '100%',
        height: typography.pxToRem(136),
        objectFit: 'cover',
        backgroundColor: palette.background.default,
        [breakpoints.up('sm')]: {
            height: typography.pxToRem(176),
        },
        [breakpoints.up('md')]: {
            height: typography.pxToRem(210),
        },
    };
});

export const StyledBannerBody = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        gap: spacing(2.5),
        padding: spacing(3),
        [breakpoints.up('sm')]: {
            gap: spacing(3),
            padding: spacing(4),
        },
        [breakpoints.up('md')]: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: spacing(5),
            padding: spacing(4.5, 5),
        },
    };
});

export const StyledBannerInfo = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        gap: spacing(1.25),
        minWidth: 0,
    };
});

export const StyledBannerTitleRow = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: spacing(2),
    };
});

export const StyledBannerTitle = styled(Typography)<TypographyProps<'h1'>>(({
    theme,
}) => {
    const { typography, breakpoints } = theme;
    return {
        fontWeight: typography.fontWeightBold,
        fontSize: typography.pxToRem(18),
        lineHeight: 1.25,
        [breakpoints.up('sm')]: {
            fontSize: typography.pxToRem(22),
        },
        [breakpoints.up('md')]: {
            fontSize: typography.pxToRem(24),
        },
    };
});

export const StyledBannerRatingBadge = styled(Paper)(({ theme }) => {
    const { palette, spacing, shape } = theme;
    return {
        display: 'inline-flex',
        alignItems: 'center',
        gap: spacing(0.75),
        padding: spacing(0.5, 1.75),
        borderRadius: shape.pill,
        backgroundColor: palette.success.main,
        color: palette.success.contrastText,
    };
});

export const StyledBannerRatingText = styled(Typography)(({ theme }) => {
    const { typography } = theme;
    return {
        fontWeight: typography.fontWeightBold,
        fontSize: typography.pxToRem(12),
        lineHeight: 1,
        color: 'inherit',
    };
});

export const StyledBannerRatingIcon = styled(StarRoundedIcon)(({ theme }) => {
    const { typography } = theme;
    return {
        fontSize: typography.pxToRem(14),
        color: 'inherit',
    };
});

export const StyledBannerMetaRow = styled(Stack)(({ theme }) => {
    const { spacing, palette } = theme;
    return {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing(1.5),
        color: palette.text.secondary,
    };
});

export const StyledBannerActions = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing(2),
        '& > *': {
            flex: '1 1 0',
            minWidth: spacing(32),
        },
        [breakpoints.up('md')]: {
            flexShrink: 0,
            justifyContent: 'flex-end',
            '& > *': {
                flex: '0 0 auto',
                minWidth: 'auto',
            },
        },
    };
});
