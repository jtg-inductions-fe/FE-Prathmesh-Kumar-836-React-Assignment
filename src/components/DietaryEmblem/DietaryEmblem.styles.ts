import { Stack, SvgIcon } from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledDietaryGroup = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing(1),
        flexShrink: 0,
    };
});

export const StyledDietaryIcon = styled(SvgIcon, {
    shouldForwardProp: (prop) => prop !== 'isVeg',
})<{ isVeg: boolean }>(({ theme, isVeg }) => {
    const { palette, typography } = theme;
    return {
        fontSize: typography.pxToRem(16),
        color: isVeg ? palette.success.main : palette.error.main,
    };
});
