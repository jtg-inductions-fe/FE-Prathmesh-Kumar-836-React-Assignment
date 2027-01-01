import type { Components, Theme } from '@mui/material/styles';

import RobotoSlabVariableTTF from '@assets/fonts/roboto-slab/RobotoSlab-VariableFont_wght.ttf';

export const components: Components<Theme> = {
    MuiCssBaseline: {
        styleOverrides: ({ palette }) => ({
            '@font-face': {
                fontDisplay: 'swap',
                fontFamily: 'Roboto Slab',
                fontStyle: 'normal',
                fontWeight: '100 900',
                src: `url(${RobotoSlabVariableTTF}) format('truetype')`,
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
            root: ({ theme }) => {
                const { typography, shape } = theme;
                return {
                    borderRadius: shape.md,
                    fontWeight: typography.fontWeightMedium,
                    textTransform: 'none',
                };
            },
            outlined: ({ theme }) => {
                const { palette } = theme;
                return {
                    borderColor: palette.divider,
                };
            },
        },
    },
    MuiPaper: {
        styleOverrides: {
            rounded: ({ theme }) => {
                const { shape } = theme;
                return {
                    borderRadius: shape.lg,
                };
            },
        },
    },
    MuiCard: {
        defaultProps: {
            elevation: 0,
        },
        styleOverrides: {
            root: ({ theme }) => {
                const { palette } = theme;
                return {
                    border: `1px solid ${palette.divider}`,
                    boxShadow:
                        '0 1px 3px rgba(16, 24, 40, 0.06), 0 1px 2px rgba(16, 24, 40, 0.04)',
                };
            },
        },
    },
    MuiOutlinedInput: {
        styleOverrides: {
            root: ({ theme }) => {
                const { palette, shape } = theme;
                return {
                    borderRadius: shape.md,
                    backgroundColor: palette.background.paper,
                    '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: palette.divider,
                    },
                };
            },
        },
    },
    MuiChip: {
        styleOverrides: {
            root: ({ theme }) => {
                const { typography, shape } = theme;
                return {
                    fontWeight: typography.fontWeightMedium,
                    borderRadius: shape.pill,
                };
            },
        },
    },
    MuiTab: {
        styleOverrides: {
            root: ({ theme }) => {
                const { spacing, typography } = theme;
                return {
                    textTransform: 'none',
                    fontWeight: typography.fontWeightMedium,
                    minHeight: spacing(11),
                };
            },
        },
    },
};
