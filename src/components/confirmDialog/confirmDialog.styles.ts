import { DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledDialogTitle = styled(DialogTitle)(({ theme }) => ({
    fontWeight: theme.typography.fontWeightMedium,
}));

export const StyledDialogContent = styled(DialogContent)(({ theme }) => ({
    paddingTop: theme.spacing(1),
}));

export const StyledDialogActions = styled(DialogActions)(({ theme }) => ({
    paddingInline: theme.spacing(6),
    paddingBottom: theme.spacing(4),
    gap: theme.spacing(2),
}));
