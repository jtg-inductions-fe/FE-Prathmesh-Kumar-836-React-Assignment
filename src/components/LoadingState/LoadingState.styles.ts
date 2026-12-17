import { Stack } from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledLoadingRoot = styled(Stack, {
    shouldForwardProp: (prop) => prop !== 'isFullHeight',
})<{ isFullHeight?: boolean }>(({ theme: { spacing }, isFullHeight }) => ({
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    gap: spacing(3),
    padding: spacing(8),
    minHeight: isFullHeight ? '50vh' : 'auto',
}));
