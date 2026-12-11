import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';

export const ShellRoot = styled(Box)(({ theme: { palette } }) => ({
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: palette.background.default,
}));
