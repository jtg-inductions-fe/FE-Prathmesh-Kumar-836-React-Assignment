import StarRoundedIcon from '@mui/icons-material/StarRounded';
import {
    Card,
    CardActionArea,
    type CardActionAreaProps,
    CardContent,
    CardMedia,
    type CardMediaProps,
    IconButton,
    Paper,
    Stack,
    SvgIcon,
    Typography,
    type TypographyProps,
} from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

import { COLORS, LAYOUT } from '@constants';

export const StyledRestaurantCard = styled(Card)(({ theme }) => {
    const { palette } = theme;
    return {
        position: 'relative',
        height: '100%',
        transition:
            'transform 150ms ease, box-shadow 150ms ease, border-color 150ms ease',
        '&:hover': {
            transform: 'translateY(-2px)',
            borderColor: palette.primary.light,
            boxShadow: `0 6px 18px ${alpha(palette.secondary.dark, 0.08)}`,
        },
    };
});

export const StyledCardOverlayActions = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        position: 'absolute',
        top: spacing(3.5),
        right: spacing(3.5),
        zIndex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing(1),
        [breakpoints.up('sm')]: {
            top: spacing(4),
            right: spacing(4),
        },
    };
});

export const StyledCardOverlayButton = styled(IconButton, {
    shouldForwardProp: (prop) => prop !== 'isDestructive',
})<{ isDestructive?: boolean }>(({ theme, isDestructive }) => {
    const { palette } = theme;
    return {
        backgroundColor: alpha(palette.background.paper, 0.92),
        color: isDestructive ? palette.error.main : palette.text.primary,
        border: `1px solid ${palette.divider}`,
        boxShadow: `0 2px 6px ${alpha(palette.secondary.dark, 0.12)}`,
        '&:hover': {
            backgroundColor: isDestructive
                ? palette.error.light
                : palette.background.paper,
        },
    };
});

export const StyledCardActionArea = styled(CardActionArea)(({ theme }) => {
    const { mixins } = theme;
    return {
        ...mixins.flexColumn(),
        alignItems: 'stretch',
        justifyContent: 'flex-start',
        height: '100%',
    };
}) as <C extends React.ElementType>(
    props: CardActionAreaProps<C, { component?: C }>,
) => React.ReactElement;

export const StyledCardMediaWrapper = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        position: 'relative',
        padding: spacing(2, 2, 0),
        [breakpoints.up('sm')]: {
            padding: spacing(2.5, 2.5, 0),
        },
    };
});

export const StyledCardMedia = styled(CardMedia)<CardMediaProps<'img'>>(({
    theme,
}) => {
    const { palette } = theme;
    return {
        width: '100%',
        aspectRatio: '16 / 10',
        objectFit: 'cover',
        borderRadius: LAYOUT.borderRadius.md,
        backgroundColor: palette.background.default,
    };
});

export const StyledRatingBadge = styled(Paper)(
    ({ theme: { palette, spacing } }) => ({
        position: 'absolute',
        bottom: spacing(-2),
        right: spacing(4),
        display: 'inline-flex',
        alignItems: 'center',
        gap: spacing(0.75),
        padding: spacing(0.75, 2),
        borderRadius: LAYOUT.borderRadius.pill,
        border: `1px solid ${palette.divider}`,
        backgroundColor: palette.background.paper,
        boxShadow: `0 2px 6px ${alpha(palette.secondary.dark, 0.1)}`,
    }),
);

export const StyledRatingText = styled(Typography)(
    ({ theme: { typography } }) => ({
        fontWeight: typography.fontWeightBold,
        fontSize: typography.pxToRem(13),
        lineHeight: 1,
    }),
);

export const StyledRatingIcon = styled(StarRoundedIcon)(
    ({ theme: { typography } }) => ({
        fontSize: typography.pxToRem(16),
        color: COLORS.WARNING.STAR,
    }),
);

export const StyledCardContent = styled(CardContent)(
    ({ theme: { spacing, mixins, breakpoints } }) => ({
        ...mixins.flexColumn(),
        gap: spacing(1),
        padding: spacing(3, 2.5, 2.5),
        '&:last-child': {
            paddingBottom: spacing(2.5),
        },
        [breakpoints.up('sm')]: {
            padding: spacing(3.5, 3, 3),
            '&:last-child': {
                paddingBottom: spacing(3),
            },
        },
    }),
);

export const StyledTitleRow = styled(Stack)(
    ({ theme: { spacing, mixins } }) => ({
        ...mixins.flexBetween(),
        flexDirection: 'row',
        gap: spacing(2),
    }),
);

export const StyledRestaurantName = styled(Typography)<TypographyProps<'h2'>>(
    ({ theme: { mixins, typography, breakpoints } }) => ({
        ...mixins.lineClamp(1),
        fontWeight: typography.fontWeightBold,
        fontSize: typography.pxToRem(15),
        [breakpoints.up('sm')]: {
            fontSize: typography.pxToRem(16),
        },
    }),
);

export const StyledDietaryGroup = styled(Stack)(({ theme: { spacing } }) => ({
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(1),
    flexShrink: 0,
}));

export const StyledDietaryIcon = styled(SvgIcon, {
    shouldForwardProp: (prop) => prop !== 'isVeg',
})<{ isVeg: boolean }>(({ theme: { palette, typography }, isVeg }) => ({
    fontSize: typography.pxToRem(16),
    color: isVeg ? palette.success.main : palette.error.main,
}));

export const StyledCuisinesText = styled(Typography)(
    ({ theme: { mixins } }) => ({
        ...mixins.lineClamp(1),
    }),
);

export const StyledMetaRow = styled(Stack)(({ theme: { spacing } }) => ({
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing(1.5),
}));

export const StyledStatusText = styled(Typography, {
    shouldForwardProp: (prop) => prop !== 'isOpen',
})<{ isOpen: boolean }>(({ theme: { palette, typography }, isOpen }) => ({
    color: isOpen ? palette.success.main : palette.error.main,
    fontWeight: typography.fontWeightMedium,
}));
