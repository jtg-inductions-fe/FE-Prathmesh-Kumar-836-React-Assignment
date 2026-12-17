import {
    DialogActions,
    DialogContent,
    DialogTitle,
    Stack,
} from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledDialogTitle = styled(DialogTitle)(
    ({ theme: { typography } }) => ({
        fontWeight: typography.fontWeightBold,
    }),
);

export const StyledDialogContent = styled(DialogContent)(
    ({ theme: { spacing } }) => ({
        paddingTop: spacing(2),
    }),
);

export const StyledFormStack = styled(Stack)(({ theme: { spacing } }) => ({
    gap: spacing(1.5),
    paddingTop: spacing(1),
})) as typeof Stack;

export const StyledFormRow = styled(Stack)(
    ({ theme: { spacing, breakpoints } }) => ({
        gap: spacing(1.5),
        [breakpoints.up('sm')]: {
            flexDirection: 'row',
        },
    }),
);

export const StyledDialogActions = styled(DialogActions)(
    ({ theme: { spacing } }) => ({
        padding: spacing(2, 3, 3),
        gap: spacing(1.5),
    }),
);
