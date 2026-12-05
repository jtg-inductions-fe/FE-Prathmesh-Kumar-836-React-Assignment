import type { Theme } from '@mui/material/styles';
import type {
    TypographyOptions,
    TypographyUtils,
} from '@mui/material/styles/createTypography';

import { HTML_FONT_SIZE } from '@constant';

/* Custom px to rem function */
const typographyUtil: TypographyUtils = {
    /**
     * Converts a pixel value to rem units.
     * @param px - The pixel value to convert.
     * @returns The equivalent value in rem units as a string.
     */
    pxToRem: (px: number) => `${px / HTML_FONT_SIZE}rem`,
};

/**
 * Creates a typography block with responsive heading and body styles.
 * @param theme - Theme object to access the breakpoints.
 * @returns TypographyOptions for ZestPlate.
 */
const typographyStyle = (theme: Theme): TypographyOptions => ({
    fontFamily: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`,
    htmlFontSize: HTML_FONT_SIZE,

    fontWeightLight: 400,
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 700,

    h1: {
        fontSize: typographyUtil.pxToRem(24),
        fontWeight: 700,
        lineHeight: typographyUtil.pxToRem(32),
        letterSpacing: '-0.02em',
        [theme.breakpoints.up('md')]: {
            fontSize: typographyUtil.pxToRem(28),
            lineHeight: typographyUtil.pxToRem(36),
        },
    },
    h2: {
        fontSize: typographyUtil.pxToRem(20),
        fontWeight: 700,
        lineHeight: typographyUtil.pxToRem(28),
        letterSpacing: '-0.015em',
        [theme.breakpoints.up('md')]: {
            fontSize: typographyUtil.pxToRem(24),
            lineHeight: typographyUtil.pxToRem(32),
        },
    },
    h3: {
        fontSize: typographyUtil.pxToRem(18),
        fontWeight: 600,
        lineHeight: typographyUtil.pxToRem(26),
        [theme.breakpoints.up('md')]: {
            fontSize: typographyUtil.pxToRem(20),
            lineHeight: typographyUtil.pxToRem(28),
        },
    },
    h4: {
        fontSize: typographyUtil.pxToRem(16),
        fontWeight: 600,
        lineHeight: typographyUtil.pxToRem(24),
    },
    subtitle1: {
        fontSize: typographyUtil.pxToRem(15),
        fontWeight: 500,
        lineHeight: typographyUtil.pxToRem(22),
    },
    subtitle2: {
        fontSize: typographyUtil.pxToRem(14),
        fontWeight: 600,
        lineHeight: typographyUtil.pxToRem(20),
    },
    body1: {
        fontSize: typographyUtil.pxToRem(14),
        fontWeight: 400,
        lineHeight: typographyUtil.pxToRem(20),
    },
    body2: {
        fontSize: typographyUtil.pxToRem(13),
        fontWeight: 400,
        lineHeight: typographyUtil.pxToRem(18),
    },
    caption: {
        fontSize: typographyUtil.pxToRem(12),
        fontWeight: 400,
        lineHeight: typographyUtil.pxToRem(16),
    },
    button: {
        fontSize: typographyUtil.pxToRem(14),
        fontWeight: 600,
        lineHeight: typographyUtil.pxToRem(20),
        textTransform: 'none',
    },
});

export const typography = { typographyStyle, typographyUtil };
