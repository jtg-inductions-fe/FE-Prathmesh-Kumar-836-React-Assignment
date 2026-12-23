import type { Components, Theme } from '@mui/material/styles';

import InterRegularTTF from '@assets/fonts/inter/inter-regular.ttf';
import InterRegularWOFF2 from '@assets/fonts/inter/inter-regular.woff2';
import { LAYOUT } from '@constants';

export const components: Components<Theme> = {
    MuiCssBaseline: {
        styleOverrides: ({ palette }) => ({
            '@font-face': {
                fontDisplay: 'swap',
                fontFamily: 'Inter',
                fontStyle: 'normal',
                fontWeight: '400 700',
                src: `url(${InterRegularWOFF2}) format('woff2'), url(${InterRegularTTF}) format('truetype')`,
            },
            html: {
                fontSize: '62.5%',
            },
            body: {
                backgroundColor: palette.background.default,
                color: palette.text.primary,
            },
        }),
    },
    MuiButton: {
        defaultProps: {
            disableElevation: true,
        },
        styleOverrides: {
            root: ({ theme: { typography } }) => ({
                borderRadius: LAYOUT.borderRadius.md,
                fontWeight: typography.fontWeightMedium,
                textTransform: 'none',
            }),
            outlined: ({ theme: { palette } }) => ({
                borderColor: palette.divider,
            }),
        },
    },
    MuiCard: {
        defaultProps: {
            elevation: 0,
        },
        styleOverrides: {
            root: ({ theme: { palette } }) => ({
                border: `1px solid ${palette.divider}`,
                boxShadow:
                    '0 1px 3px rgba(16, 24, 40, 0.06), 0 1px 2px rgba(16, 24, 40, 0.04)',
            }),
        },
    },
    MuiOutlinedInput: {
        styleOverrides: {
            root: ({ theme: { palette } }) => ({
                borderRadius: LAYOUT.borderRadius.md,
                backgroundColor: palette.background.paper,
                '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: palette.divider,
                },
            }),
        },
    },
    MuiChip: {
        styleOverrides: {
            root: ({ theme: { typography } }) => ({
                fontWeight: typography.fontWeightMedium,
                borderRadius: LAYOUT.borderRadius.pill,
            }),
        },
    },
    MuiTab: {
        styleOverrides: {
            root: ({ theme: { spacing, typography } }) => ({
                textTransform: 'none',
                fontWeight: typography.fontWeightMedium,
                minHeight: spacing(11),
            }),
        },
    },
};
