import { Alert } from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledFeedbackAlert = styled(Alert)(({ theme }) => ({
    width: '100%',
    borderRadius: theme.layout.borderRadius.md,
}));
