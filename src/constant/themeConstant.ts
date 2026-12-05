/**
 * Color palette used in the ZestPlate application.
 * @constant
 */
export const COLORS = {
    PRIMARY: {
        MAIN: '#D95312',
        LIGHT: '#F28444',
        DARK: '#B8430C',
        TINT: '#FDF0E8',
        CONTRAST_TEXT: '#FFFFFF',
    },
    SECONDARY: {
        MAIN: '#2D3136',
        LIGHT: '#667085',
        DARK: '#1A1D20',
        CONTRAST_TEXT: '#FFFFFF',
    },
    SUCCESS: {
        MAIN: '#2E7D32',
        LIGHT: '#E8F5E9',
        DARK: '#1B5E20',
        CONTRAST_TEXT: '#FFFFFF',
    },
    ERROR: {
        MAIN: '#B9382C',
        LIGHT: '#FDECEC',
        DARK: '#8E271E',
        CONTRAST_TEXT: '#FFFFFF',
    },
    WARNING: {
        MAIN: '#D97706',
        LIGHT: '#FEF3C7',
        STAR: '#EAB308',
        CONTRAST_TEXT: '#FFFFFF',
    },
    INFO: {
        MAIN: '#2563EB',
        LIGHT: '#DBEAFE',
        CONTRAST_TEXT: '#FFFFFF',
    },
    BACKGROUND: {
        DEFAULT: '#F8F7F5',
        PAPER: '#FFFFFF',
        SUBTLE: '#F2F4F7',
    },
    TEXT: {
        PRIMARY: '#1F2429',
        SECONDARY: '#667085',
        DISABLED: '#98A2B3',
    },
    DIVIDER: '#E4E7EC',
} as const;

/**
 * Base font size in pixels.
 * @constant
 */
export const HTML_FONT_SIZE = 10;

/**
 * Scaling factor used for spacing.
 * @constant
 */
export const SCALING_FACTOR = 4;

/**
 * Layout and shape constants aligned with responsive breakpoints.
 * @constant
 */
export const LAYOUT = {
    MAX_CONTENT_WIDTH: 1280,
    HEADER_HEIGHT: {
        MOBILE: 56,
        DESKTOP: 64,
    },
    BORDER_RADIUS: {
        SM: 6,
        MD: 8,
        LG: 12,
        PILL: 999,
    },
} as const;
