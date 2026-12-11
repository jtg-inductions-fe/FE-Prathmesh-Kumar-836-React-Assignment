import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';

export const LoadingRoot = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isFullHeight',
})<{ isFullHeight?: boolean }>(
    ({ theme: { spacing, mixins }, isFullHeight }) => ({
        ...mixins.flexBox({ flexDirection: 'column' }),
        gap: spacing(3),
        padding: spacing(8),
        minHeight: isFullHeight ? '50vh' : 'auto',
        textAlign: 'center',
    }),
);
