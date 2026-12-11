import { DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledDialogTitle = styled(DialogTitle)(
    ({ theme: { typography } }) => ({
        fontWeight: typography.fontWeightMedium,
    }),
);

export const StyledDialogContent = styled(DialogContent)(
    ({ theme: { spacing } }) => ({
        paddingTop: spacing(1),
    }),
);

export const StyledDialogActions = styled(DialogActions)(
    ({ theme: { spacing } }) => ({
        paddingInline: spacing(6),
        paddingBottom: spacing(4),
        gap: spacing(2),
    }),
);
