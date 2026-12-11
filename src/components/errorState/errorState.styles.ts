import { Alert, Box } from '@mui/material';
import { styled } from '@mui/material/styles';

export const ErrorRoot = styled(Box)(({ theme: { spacing } }) => ({
    width: '100%',
    paddingBlock: spacing(2),
}));

export const StyledErrorAlert = styled(Alert)(
    ({ theme: { layout, spacing } }) => ({
        borderRadius: layout.borderRadius.md,
        alignItems: 'center',
        '& .MuiAlert-message': {
            flex: 1,
        },
        paddingInline: spacing(4),
        paddingBlock: spacing(3),
    }),
);
