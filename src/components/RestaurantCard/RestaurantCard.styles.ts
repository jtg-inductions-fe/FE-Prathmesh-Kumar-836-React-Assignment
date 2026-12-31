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

export const StyledRestaurantCard = styled(Card)(({ theme }) => {
    const { palette, shadows, transitions } = theme;
    return {
        position: 'relative',
        height: '100%',
        transition: transitions.create(
            ['transform', 'box-shadow', 'border-color'],
            { duration: transitions.duration.shortest },
        ),
        '&:hover': {
            transform: 'translateY(-2px)',
            borderColor: palette.primary.light,
            boxShadow: shadows[2],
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
    const { palette, shadows } = theme;
    return {
        backgroundColor: alpha(palette.background.paper, 0.92),
        color: isDestructive ? palette.error.main : palette.text.primary,
        border: `1px solid ${palette.divider}`,
        boxShadow: shadows[1],
        '&:hover': isDestructive
            ? {
                  backgroundColor: palette.error.main,
                  color: palette.error.contrastText,
                  borderColor: palette.error.main,
              }
            : {
                  backgroundColor: palette.background.paper,
              },
    };
});

export const StyledCardActionArea = styled(CardActionArea)({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    justifyContent: 'flex-start',
    height: '100%',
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
    const { palette, shape } = theme;
    return {
        width: '100%',
        aspectRatio: '16 / 10',
        objectFit: 'cover',
        borderRadius: shape.md,
        backgroundColor: palette.background.default,
    };
});

export const StyledRatingBadge = styled(Paper)(({ theme }) => {
    const { palette, spacing, shape, shadows } = theme;
    return {
        position: 'absolute',
        bottom: spacing(-2),
        right: spacing(4),
        display: 'inline-flex',
        alignItems: 'center',
        gap: spacing(0.75),
        padding: spacing(0.75, 2),
        borderRadius: shape.pill,
        border: `1px solid ${palette.divider}`,
        backgroundColor: palette.background.paper,
        boxShadow: shadows[1],
    };
});

export const StyledRatingText = styled(Typography)(({ theme }) => {
    const { typography } = theme;
    return {
        fontWeight: typography.fontWeightBold,
        fontSize: typography.pxToRem(13),
        lineHeight: 1,
    };
});

export const StyledRatingIcon = styled(StarRoundedIcon)(({ theme }) => {
    const { palette, typography } = theme;
    return {
        fontSize: typography.pxToRem(16),
        color: palette.warning.main,
    };
});

export const StyledCardContent = styled(CardContent)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        display: 'flex',
        flexDirection: 'column',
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
    };
});

export const StyledTitleRow = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: spacing(2),
    };
});

export const StyledRestaurantName = styled(Typography)<TypographyProps<'h2'>>(({
    theme,
}) => {
    const { mixins, typography, breakpoints } = theme;
    return {
        ...mixins.lineClamp(1),
        fontWeight: typography.fontWeightBold,
        fontSize: typography.pxToRem(15),
        [breakpoints.up('sm')]: {
            fontSize: typography.pxToRem(16),
        },
    };
});

export const StyledDietaryGroup = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing(1),
        flexShrink: 0,
    };
});

export const StyledDietaryIcon = styled(SvgIcon, {
    shouldForwardProp: (prop) => prop !== 'isVeg',
})<{ isVeg: boolean }>(({ theme, isVeg }) => {
    const { palette, typography } = theme;
    return {
        fontSize: typography.pxToRem(16),
        color: isVeg ? palette.success.main : palette.error.main,
    };
});

export const StyledCuisinesText = styled(Typography)(({ theme }) => {
    const { mixins } = theme;
    return {
        ...mixins.lineClamp(1),
    };
});

export const StyledMetaRow = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: spacing(1.5),
    };
});

export const StyledStatusText = styled(Typography, {
    shouldForwardProp: (prop) => prop !== 'isOpen',
})<{ isOpen: boolean }>(({ theme, isOpen }) => {
    const { palette, typography } = theme;
    return {
        color: isOpen ? palette.success.main : palette.error.main,
        fontWeight: typography.fontWeightMedium,
    };
});
