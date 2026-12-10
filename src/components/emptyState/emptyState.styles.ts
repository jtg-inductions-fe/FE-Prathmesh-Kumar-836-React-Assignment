import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';

export const EmptyRoot = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    gap: theme.spacing(2),
    padding: theme.spacing(8),
    borderRadius: theme.layout.borderRadius.lg,
    border: `1px dashed ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.paper,
}));

export const EmptyIconWrapper = styled(Box)(({ theme }) => ({
    width: 48,
    height: 48,
    borderRadius: theme.layout.borderRadius.pill,
    backgroundColor: theme.palette.background.default,
    color: theme.palette.text.secondary,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing(1),
}));
