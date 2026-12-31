import { Box, Paper, Typography } from '@mui/material';
import { alpha, type Palette, styled } from '@mui/material/styles';

const getHeroBackground = (palette: Palette, imageUrl: string) =>
    `linear-gradient(180deg, ${alpha(palette.secondary.dark, 0.72)} 0%, ${alpha(palette.secondary.dark, 0.35)} 55%, ${alpha(palette.secondary.dark, 0.55)} 100%), url(${imageUrl})`;

export const StyledAuthMain = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'imageUrl',
})<{ imageUrl: string }>(({ theme, imageUrl }) => {
    const { palette, spacing, breakpoints } = theme;
    return {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        padding: spacing(4),
        [breakpoints.down('md')]: {
            backgroundImage: getHeroBackground(palette, imageUrl),
            backgroundSize: 'cover',
            backgroundPosition: 'center',
        },
    };
});

export const StyledAuthSplitCard = styled(Paper)(({ theme }) => {
    const { typography, breakpoints } = theme;
    return {
        width: '100%',
        maxWidth: typography.pxToRem(460),
        overflow: 'hidden',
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
    const { palette, spacing, breakpoints } = theme;
    return {
        display: 'none',
        padding: spacing(8),
        backgroundImage: getHeroBackground(palette, imageUrl),
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: palette.common.white,
        [breakpoints.up('md')]: {
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
        },
    };
});

export const StyledAuthHeroTitle = styled(Typography)(({ theme }) => {
    const { breakpoints, typography } = theme;
    return {
        lineHeight: 1.25,
        [breakpoints.up('md')]: {
            fontSize: typography.pxToRem(64),
            lineHeight: 1,
        },
    };
});
