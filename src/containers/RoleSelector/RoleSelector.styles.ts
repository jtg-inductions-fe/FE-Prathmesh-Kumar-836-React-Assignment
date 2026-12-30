import {
    Box,
    type BoxProps,
    FormLabel,
    type FormLabelProps,
    Radio,
    RadioGroup,
    Typography,
} from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

export const StyledRoleLegend = styled(FormLabel)<FormLabelProps<'legend'>>(({
    theme,
}) => {
    const { spacing, typography, palette } = theme;
    return {
        marginBottom: spacing(2),
        fontSize: typography.subtitle2.fontSize,
        fontWeight: typography.subtitle2.fontWeight,
        lineHeight: typography.subtitle2.lineHeight,
        color: palette.text.primary,
        '&.Mui-focused': {
            color: palette.text.primary,
        },
    };
});

export const StyledRoleGrid = styled(RadioGroup)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: spacing(2),
        marginBottom: spacing(5),
        [breakpoints.up('sm')]: {
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: spacing(3),
        },
    };
});

export const StyledRoleCard = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'selected' && prop !== 'disabled',
})<BoxProps<'label'> & { selected: boolean; disabled: boolean }>(({
    theme,
    selected,
    disabled,
}) => {
    const { palette, spacing, breakpoints, mixins, transitions } = theme;
    return {
        ...mixins.flexAlignCenter(),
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
        cursor: disabled ? 'default' : 'pointer',
        opacity: disabled ? 0.6 : 1,
        transition: transitions.create(['border-color', 'background-color'], {
            duration: transitions.duration.shortest,
        }),
        '&:hover': {
            borderColor: disabled
                ? palette.divider
                : selected
                  ? palette.primary.main
                  : palette.text.secondary,
        },
        '&:focus-within': {
            outline: `2px solid ${palette.primary.main}`,
            outlineOffset: 2,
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

export const StyledRoleRadio = styled(Radio)({
    padding: 0,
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
});
