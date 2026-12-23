import { formHelperTextClasses, TextField } from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledFormTextField = styled(TextField)(({ theme }) => {
    const { typography } = theme;
    return {
        [`& .${formHelperTextClasses.root}`]: {
            minHeight: typography.pxToRem(18),
            lineHeight: typography.pxToRem(16),
        },
    };
});
