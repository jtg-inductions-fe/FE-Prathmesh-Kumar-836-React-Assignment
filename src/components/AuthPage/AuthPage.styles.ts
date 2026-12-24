import { Box, Paper, Stack, Tab, Typography } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

export const StyledAuthPageRoot = styled(Stack)(({ theme }) => {
    const { palette } = theme;
    return {
        minHeight: '100dvh',
        backgroundColor: palette.background.default,
    };
});

export const StyledAuthMain = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'imageUrl',
})<{ imageUrl: string }>(({ theme, imageUrl }) => {
    const { palette, spacing, breakpoints, mixins } = theme;
    return {
        ...mixins.flexCenter(),
        flex: 1,
        padding: spacing(4),
        [breakpoints.down('md')]: {
            backgroundImage: `linear-gradient(180deg, ${alpha(palette.secondary.dark, 0.72)} 0%, ${alpha(palette.secondary.dark, 0.35)} 55%, ${alpha(palette.secondary.dark, 0.55)} 100%), url(${imageUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
        },
    };
});

export const StyledAuthSplitCard = styled(Paper)(({ theme }) => {
    const { palette, typography, breakpoints, shape, shadows } = theme;
    return {
        width: '100%',
        maxWidth: typography.pxToRem(460),
        overflow: 'hidden',
        borderRadius: shape.borderRadius,
        border: `1px solid ${palette.divider}`,
        boxShadow: shadows[3],
        display: 'grid',
        gridTemplateColumns: '1fr',
        [breakpoints.up('md')]: {
            minHeight: typography.pxToRem(620),
            maxWidth: typography.pxToRem(920),
            gridTemplateColumns: '1.05fr 1fr',
        },
    };
});

export const StyledAuthHeroPanel = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'imageUrl',
})<{ imageUrl: string }>(({ theme, imageUrl }) => {
    const { palette, spacing, breakpoints, mixins } = theme;
    return {
        display: 'none',
        position: 'relative',
        padding: spacing(8),
        backgroundImage: `linear-gradient(180deg, ${alpha(palette.secondary.dark, 0.72)} 0%, ${alpha(palette.secondary.dark, 0.35)} 55%, ${alpha(palette.secondary.dark, 0.55)} 100%), url(${imageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: palette.common.white,
        [breakpoints.up('md')]: {
            ...mixins.flexColumn(),
            justifyContent: 'center',
        },
    };
});

export const StyledAuthHeroTitle = styled(Typography)(({ theme }) => {
    const { typography, breakpoints } = theme;
    return {
        fontWeight: typography.fontWeightBold,
        lineHeight: 1.25,
        [breakpoints.up('md')]: {
            fontSize: typography.pxToRem(64),
            lineHeight: 1,
        },
    };
});

export const StyledAuthFormPanel = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        padding: spacing(5),
        gap: spacing(4),
        [breakpoints.up('sm')]: {
            padding: spacing(6),
        },
    };
});

export const StyledAuthFormTab = styled(Tab)(({ theme }) => {
    const { typography, shape } = theme;
    return {
        borderRadius: Number(shape.borderRadius) / 2,
        fontWeight: typography.fontWeightBold,
    };
});
