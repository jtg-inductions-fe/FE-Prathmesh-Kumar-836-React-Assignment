import {
    Box,
    ButtonBase,
    buttonBaseClasses,
    Stack,
    Typography,
} from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

export const StyledRoleSelectorRoot = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        gap: spacing(2),
        marginBottom: spacing(5),
    };
});

export const StyledRoleGrid = styled(Box)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: spacing(2),
        [breakpoints.up('sm')]: {
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: spacing(3),
        },
    };
});

export const StyledRoleCardButton = styled(ButtonBase, {
    shouldForwardProp: (prop) => prop !== 'selected',
})<{ selected: boolean }>(({ theme, selected }) => {
    const { palette, spacing, breakpoints, mixins, transitions } = theme;
    return {
        ...mixins.flexBetween(),
        ...mixins.formControl(),
        position: 'relative',
        flexDirection: 'row',
        gap: spacing(2),
        padding: spacing(2, 3),
        border: `1.5px solid ${selected ? palette.primary.main : palette.divider}`,
        backgroundColor: selected
            ? alpha(palette.primary.main, 0.08)
            : palette.background.paper,
        color: palette.text.primary,
        fontFamily: 'inherit',
        textAlign: 'left',
        transition: transitions.create(['border-color', 'background-color'], {
            duration: transitions.duration.shortest,
        }),
        '&:hover': {
            borderColor: selected
                ? palette.primary.main
                : palette.text.secondary,
        },
        '&:focus-visible': {
            outline: `2px solid ${palette.primary.main}`,
            outlineOffset: 2,
        },
        [`&.${buttonBaseClasses.disabled}`]: {
            opacity: 0.6,
            cursor: 'default',
        },
        [breakpoints.up('sm')]: {
            ...mixins.flexCenter(),
            flexDirection: 'column',
            minHeight: 'auto',
            textAlign: 'center',
            paddingBlock: spacing(4),
        },
    };
});

export const StyledRoleLabel = styled(Typography)(({ theme }) => {
    const { typography } = theme;
    return {
        fontWeight: typography.fontWeightMedium,
    };
});

export const StyledSelectedBadge = styled(Box)(({ theme }) => {
    const { palette, spacing, breakpoints, mixins } = theme;
    return {
        ...mixins.flexAlignCenter(),
        display: 'inline-flex',
        position: 'absolute',
        top: spacing(1.5),
        right: spacing(1.5),
        color: palette.primary.main,
        [breakpoints.down('sm')]: {
            display: 'none',
        },
    };
}) as typeof Box;
