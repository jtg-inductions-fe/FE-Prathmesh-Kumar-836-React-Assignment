import { styled } from '@mui/material/styles';

export const StyledAppShell = styled('div')(({ theme: { palette } }) => ({
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: palette.background.default,
}));
