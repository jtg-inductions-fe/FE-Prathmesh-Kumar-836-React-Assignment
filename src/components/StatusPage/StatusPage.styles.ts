import { Avatar, Paper, Stack, type StackProps } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

export const StyledStatusPageWrapper = styled(Stack)<StackProps<'main'>>(({
    theme,
}) => {
    const { spacing } = theme;
    return {
        minHeight: '100dvh',
        alignItems: 'center',
        justifyContent: 'center',
        padding: spacing(4),
    };
});

export const StyledStatusCard = styled(Paper)(({ theme }) => {
    const { shape, spacing, typography } = theme;
    return {
        width: '100%',
        maxWidth: typography.pxToRem(480),
        padding: spacing(8, 6),
        borderRadius: shape.lg,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: spacing(3),
    };
});

export const StyledStatusIconBadge = styled(Avatar)(({ theme }) => {
    const { palette, spacing, typography } = theme;
    return {
        width: typography.pxToRem(56),
        height: typography.pxToRem(56),
        backgroundColor: alpha(palette.primary.main, 0.1),
        color: palette.primary.main,
        marginBottom: spacing(1),
    };
});

export const StyledStatusActions = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: spacing(2),
        marginTop: spacing(2),
    };
});
