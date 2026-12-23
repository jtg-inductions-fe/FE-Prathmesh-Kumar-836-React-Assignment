import { createTheme } from '@mui/material/styles';

import { LAYOUT, SCALING_FACTOR } from '@constants';

/* Customized MUI components themes */
import { components } from './components';
/* Customized foundation themes */
import { breakpoints, mixins, palette, typography } from './foundations';

/* 
Initialize the theme with base theme elements (excluding typography styles and spacing to ensure the theme has correct breakpoints and pxToRem function set.)
*/
let theme = createTheme({
    breakpoints,
    components,
    mixins: mixins.mixinsUtil,
    palette,
    shape: {
        borderRadius: LAYOUT.borderRadius.lg,
        ...LAYOUT.borderRadius,
    },
    spacing: (factor: number) =>
        theme.typography.pxToRem(factor * SCALING_FACTOR),
    typography: {
        fontFamily: 'Roboto Slab',
        ...typography.typographyUtil,
    },
});

/* Extend the base theme with additional configurations */
theme = createTheme(theme, {
    mixins: mixins.mixinsStyle(theme),
    typography: {
        ...typography.typographyStyle(theme),
    },
});

export { theme };
