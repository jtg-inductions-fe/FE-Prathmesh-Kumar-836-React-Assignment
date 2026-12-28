import { Alert } from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledToastAlert = styled(Alert)(({ theme }) => {
    const { shape } = theme;
    return {
        width: '100%',
        borderRadius: shape.md,
    };
});
