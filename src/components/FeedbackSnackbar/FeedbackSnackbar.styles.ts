import { Alert } from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledFeedbackAlert = styled(Alert)(({ theme: { layout } }) => ({
    width: '100%',
    borderRadius: layout.borderRadius.md,
}));
