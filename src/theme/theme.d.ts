export declare module '@mui/material/styles/createMixins' {
    interface Mixins {
        lineClamp: (lines: number) => CSSProperties;
        flexBox: (options?: {
            flexDirection?: 'row' | 'column';
            justifyContent?: 'center' | 'space-between';
        }) => CSSProperties;
    }
}
