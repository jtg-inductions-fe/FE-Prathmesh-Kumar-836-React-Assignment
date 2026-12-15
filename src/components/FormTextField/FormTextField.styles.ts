import { formHelperTextClasses, TextField } from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledFormTextField = styled(TextField)(
    ({ theme: { typography } }) => ({
        [`& .${formHelperTextClasses.root}`]: {
            minHeight: typography.pxToRem(18),
            lineHeight: typography.pxToRem(16),
        },
    }),
);
