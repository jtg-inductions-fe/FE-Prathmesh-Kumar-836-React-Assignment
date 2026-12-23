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

export const StyledDiscoveryRoot = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        gap: spacing(4),
        [breakpoints.up('md')]: {
            gap: spacing(6),
        },
    };
});

export const StyledDiscoveryToolbar = styled(Stack)(({ theme }) => {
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

export const StyledDiscoveryFilters = styled(Stack)(({ theme }) => {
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
    const { palette, breakpoints } = theme;
    return {
        width: '100%',
        [breakpoints.up('sm')]: {
            flex: 1,
            minWidth: 0,
        },
        [`& .${outlinedInputClasses.root}`]: {
            borderRadius: LAYOUT.borderRadius.md,
            backgroundColor: palette.background.paper,
        },
    };
});

export const StyledDietaryToggleGroup = styled(ToggleButtonGroup)(({
    theme,
}) => {
    const { palette, spacing, breakpoints } = theme;
    return {
        width: '100%',
        backgroundColor: palette.background.paper,
        border: `1px solid ${palette.divider}`,
        borderRadius: LAYOUT.borderRadius.pill,
        padding: spacing(0.75),
        gap: spacing(0.5),
        flexShrink: 0,
        [breakpoints.up('sm')]: {
            width: 'auto',
        },
    };
});

export const StyledDietaryToggleButton = styled(ToggleButton, {
    shouldForwardProp: (prop) => prop !== 'filterTone',
})<{ filterTone?: 'default' | 'veg' }>(({ theme, filterTone = 'default' }) => {
    const { palette, spacing, typography, breakpoints } = theme;
    return {
        flex: 1,
        border: 0,
        borderRadius: LAYOUT.borderRadius.pill,
        padding: spacing(1.25, 2.5),
        fontSize: typography.pxToRem(13),
        fontWeight: typography.fontWeightMedium,
        lineHeight: 1.2,
        textTransform: 'none',
        color:
            filterTone === 'veg' ? palette.success.dark : palette.text.primary,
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

export const StyledRestaurantGrid = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: spacing(4),
        [breakpoints.up('sm')]: {
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
        },
        [breakpoints.up('md')]: {
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: spacing(6),
        },
    };
});
