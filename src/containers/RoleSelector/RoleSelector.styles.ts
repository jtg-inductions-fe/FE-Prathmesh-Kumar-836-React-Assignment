import { RadioGroup, Stack, type StackProps } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

export const StyledRoleGrid = styled(RadioGroup)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: spacing(2),
        marginTop: spacing(2),
        [breakpoints.up('sm')]: {
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: spacing(3),
        },
    };
});

export const StyledRoleCard = styled(Stack, {
    shouldForwardProp: (prop) =>
        !['selected', 'disabled'].includes(String(prop)),
})<StackProps<'label'> & { selected: boolean; disabled: boolean }>(({
    theme,
    selected,
    disabled,
}) => {
    const { palette, spacing, breakpoints, shape } = theme;
    return {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing(2),
        width: '100%',
        padding: spacing(2, 3),
        borderRadius: shape.md,
        border: `1px solid ${selected ? palette.primary.main : palette.divider}`,
        backgroundColor: selected
            ? alpha(palette.primary.main, 0.08)
            : palette.background.paper,
        cursor: disabled ? 'default' : 'pointer',
        opacity: disabled ? 0.6 : 1,
        [breakpoints.up('sm')]: {
            flexDirection: 'column',
            justifyContent: 'center',
            textAlign: 'center',
            paddingBlock: spacing(4),
        },
    };
});
