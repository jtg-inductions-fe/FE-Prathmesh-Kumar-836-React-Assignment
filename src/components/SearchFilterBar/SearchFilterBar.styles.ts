import {
    outlinedInputClasses,
    Stack,
    TextField,
    ToggleButton,
    toggleButtonClasses,
    ToggleButtonGroup,
} from '@mui/material';
import { styled } from '@mui/material/styles';

import { LAYOUT } from '@constants';

import type { FilterOptionTone } from './SearchFilterBar.types';

export const StyledSearchFilterBarRoot = styled(Stack)(({ theme }) => {
    const { palette, spacing, breakpoints, zIndex } = theme;
    return {
        position: 'sticky',
        top: LAYOUT.HEADER_HEIGHT.DESKTOP,
        zIndex: zIndex.appBar - 1,
        backgroundColor: palette.background.default,
        paddingBlock: spacing(3),
        paddingInline: spacing(1),
        marginBlock: spacing(-3, -2),
        marginInline: spacing(-1),
        gap: spacing(3),
        [breakpoints.up('md')]: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: spacing(4),
        },
    };
});

export const StyledSearchFilterControls = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        gap: spacing(3),
        alignItems: 'stretch',
        [breakpoints.up('sm')]: {
            flexDirection: 'row',
            alignItems: 'center',
            flex: 1,
            minWidth: 0,
        },
        [breakpoints.up('md')]: {
            gap: spacing(4),
        },
    };
});

export const StyledSearchField = styled(TextField)(({ theme }) => {
    const { palette, breakpoints, shape } = theme;
    return {
        width: '100%',
        [breakpoints.up('sm')]: {
            flex: 1,
            minWidth: 0,
        },
        [`& .${outlinedInputClasses.root}`]: {
            borderRadius: shape.md,
            backgroundColor: palette.background.paper,
        },
    };
});

export const StyledFilterToggleGroup = styled(ToggleButtonGroup)(({
    theme,
}) => {
    const { palette, spacing, breakpoints, shape } = theme;
    return {
        width: '100%',
        backgroundColor: palette.background.paper,
        border: `1px solid ${palette.divider}`,
        borderRadius: shape.pill,
        padding: spacing(0.75),
        gap: spacing(0.5),
        flexShrink: 0,
        [breakpoints.up('sm')]: {
            width: 'auto',
        },
    };
});

export const StyledFilterToggleButton = styled(ToggleButton, {
    shouldForwardProp: (prop) => prop !== 'filterTone',
})<{ filterTone?: FilterOptionTone }>(({ theme, filterTone = 'default' }) => {
    const { palette, spacing, typography, breakpoints, shape } = theme;
    return {
        flex: 1,
        border: 0,
        borderRadius: shape.pill,
        padding: spacing(1.25, 2.5),
        fontSize: typography.pxToRem(13),
        fontWeight: typography.fontWeightMedium,
        lineHeight: 1.2,
        textTransform: 'none',
        color:
            filterTone === 'accent'
                ? palette.success.dark
                : palette.text.primary,
        '&:hover': {
            backgroundColor: palette.background.default,
        },
        [`&.${toggleButtonClasses.selected}`]: {
            backgroundColor: palette.primary.main,
            color: palette.primary.contrastText,
            '&:hover': {
                backgroundColor: palette.primary.dark,
            },
        },
        [breakpoints.up('sm')]: {
            flex: 'initial',
            padding: spacing(1.25, 3.5),
        },
    };
});

export const StyledToolbarAction = styled(Stack)(({ theme }) => {
    const { breakpoints } = theme;
    return {
        alignItems: 'stretch',
        [breakpoints.up('sm')]: {
            alignItems: 'center',
        },
        [breakpoints.up('md')]: {
            flexShrink: 0,
        },
    };
});
