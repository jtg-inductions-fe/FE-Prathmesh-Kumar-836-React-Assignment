import type { Components, Theme } from '@mui/material/styles';

import InterRegularTTF from '@assets/fonts/inter/inter-regular.ttf';
import InterRegularWOFF2 from '@assets/fonts/inter/inter-regular.woff2';
import { COLORS, LAYOUT } from '@constants';

export const components: Components<Theme> = {
    MuiCssBaseline: {
        styleOverrides: {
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
                backgroundColor: COLORS.BACKGROUND.DEFAULT,
                color: COLORS.TEXT.PRIMARY,
                margin: 0,
            },
        },
    },
    MuiButton: {
        defaultProps: {
            disableElevation: true,
        },
        styleOverrides: {
            root: {
                fontWeight: 600,
                textTransform: 'none',
            },
            outlined: {
                borderColor: COLORS.DIVIDER,
            },
        },
    },
    MuiCard: {
        defaultProps: {
            elevation: 0,
        },
        styleOverrides: {
            root: {
                borderRadius: LAYOUT.borderRadius.lg,
                border: `1px solid ${COLORS.DIVIDER}`,
                backgroundColor: COLORS.BACKGROUND.PAPER,
                boxShadow:
                    '0 1px 3px rgba(16, 24, 40, 0.06), 0 1px 2px rgba(16, 24, 40, 0.04)',
            },
        },
    },
    MuiPaper: {
        styleOverrides: {
            rounded: {
                borderRadius: LAYOUT.borderRadius.lg,
            },
        },
    },
    MuiOutlinedInput: {
        styleOverrides: {
            root: {
                backgroundColor: COLORS.BACKGROUND.PAPER,
                '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: COLORS.DIVIDER,
                },
            },
        },
    },
    MuiChip: {
        styleOverrides: {
            root: {
                fontWeight: 600,
                borderRadius: LAYOUT.borderRadius.pill,
            },
        },
    },
    MuiTab: {
        styleOverrides: {
            root: {
                textTransform: 'none',
                fontWeight: 600,
                minHeight: 44,
            },
        },
    },
    MuiDialog: {
        styleOverrides: {
            paper: {
                borderRadius: LAYOUT.borderRadius.lg,
            },
        },
    },
};
