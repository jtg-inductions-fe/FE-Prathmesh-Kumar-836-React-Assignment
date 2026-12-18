import { DialogActions } from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledDialogActions = styled(DialogActions)(({ theme }) => {
    const { spacing } = theme;
    return {
        paddingInline: spacing(6),
        paddingBottom: spacing(4),
        gap: spacing(2),
    };
});
