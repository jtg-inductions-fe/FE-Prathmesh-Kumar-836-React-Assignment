import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';

export const LoadingRoot = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'fullHeight',
})<{ fullHeight?: boolean }>(({ theme, fullHeight }) => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing(3),
    padding: theme.spacing(8),
    minHeight: fullHeight ? '50vh' : 'auto',
    textAlign: 'center',
}));
