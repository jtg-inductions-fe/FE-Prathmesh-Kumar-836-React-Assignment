import type { Components } from '@mui/material/styles';

import InterRegularTTF from '@assets/fonts/inter/inter-regular.ttf';
import InterRegularWOFF2 from '@assets/fonts/inter/inter-regular.woff2';
import { COLORS, LAYOUT } from '@constant';

const fontFaceDeclarations = `
    @font-face {
        font-display: swap;
        font-family: 'Inter';
        font-style: normal;
        font-weight: 400 700;
        src: url(${InterRegularWOFF2}) format('woff2'),
             url(${InterRegularTTF}) format('truetype');
    }
`;

export const components: Components = {
    MuiCssBaseline: {
        styleOverrides: {
            html: {
                fontSize: '62.5%',
            },
            body: {
                backgroundColor: COLORS.BACKGROUND.DEFAULT,
                color: COLORS.TEXT.PRIMARY,
                margin: 0,
            },
            fontFaceDeclarations,
        },
    },
    MuiButton: {
        defaultProps: {
            disableElevation: true,
        },
        styleOverrides: {
            root: {
                borderRadius: LAYOUT.BORDER_RADIUS.MD,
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
                borderRadius: LAYOUT.BORDER_RADIUS.LG,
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
                borderRadius: LAYOUT.BORDER_RADIUS.LG,
            },
        },
    },
    MuiOutlinedInput: {
        styleOverrides: {
            root: {
                borderRadius: LAYOUT.BORDER_RADIUS.MD,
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
                borderRadius: LAYOUT.BORDER_RADIUS.PILL,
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
                borderRadius: LAYOUT.BORDER_RADIUS.LG,
            },
        },
    },
};
