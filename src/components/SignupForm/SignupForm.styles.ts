import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledSignupForm = styled(Box)(({ theme }) => {
    const { spacing, mixins } = theme;
    return {
        ...mixins.flexColumn(),
        flex: 1,
        justifyContent: 'flex-start',
        gap: spacing(2.5),
    };
}) as typeof Box;
