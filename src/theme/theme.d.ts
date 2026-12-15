export declare module '@mui/system/createTheme/shape' {
    interface Shape {
        sm: number;
        md: number;
        lg: number;
        pill: number;
    }
}

export declare module '@mui/material/styles/createMixins' {
    interface Mixins {
        lineClamp: (lines?: number) => CSSProperties;
        flexCenter: () => CSSProperties;
        flexColumn: () => CSSProperties;
        flexAlignCenter: () => CSSProperties;
        flexBetween: () => CSSProperties;
        formControl: () => CSSProperties;
    }
}
