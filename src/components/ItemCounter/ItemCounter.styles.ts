import { IconButton, Stack, Typography } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

export const StyledItemCounter = styled(Stack, {
    shouldForwardProp: (prop) => prop !== 'fullWidth',
})<{ fullWidth?: boolean }>(({ theme, fullWidth = true }) => {
    const { palette, spacing, shape } = theme;
    return {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: fullWidth ? 'space-between' : 'flex-start',
        borderRadius: shape.sm,
        border: `1px solid ${palette.primary.main}`,
        backgroundColor: alpha(palette.primary.main, 0.08),
        paddingInline: fullWidth ? spacing(1) : spacing(0.5),
    };
});

export const StyledStepperButton = styled(IconButton)(({ theme }) => {
    const { palette } = theme;
    return {
        color: palette.primary.main,
    };
});

export const StyledQuantityText = styled(Typography)(({ theme }) => {
    const { palette, spacing, typography } = theme;
    return {
        fontWeight: typography.fontWeightBold,
        color: palette.primary.dark,
        paddingInline: spacing(1.5),
    };
});
