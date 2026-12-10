export declare module '@mui/material/styles/createMixins' {
    interface Mixins {
        lineClamp: (lines: number) => CSSProperties;
    }
}

export declare module '@mui/material/styles' {
    interface Theme {
        layout: {
            MAX_CONTENT_WIDTH: number;
            HEADER_HEIGHT: {
                MOBILE: number;
                DESKTOP: number;
            };
            borderRadius: {
                sm: number;
                md: number;
                lg: number;
                pill: number;
            };
        };
    }

    interface ThemeOptions {
        layout?: Theme['layout'];
    }
}
