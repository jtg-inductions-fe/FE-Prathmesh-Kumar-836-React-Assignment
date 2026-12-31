import {
    DialogActions,
    DialogContent,
    DialogTitle,
    Stack,
} from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledDialogTitle = styled(DialogTitle)(({ theme }) => {
    const { typography, spacing, breakpoints } = theme;
    return {
        fontWeight: typography.fontWeightBold,
        padding: spacing(2.5, 2.5, 1.5),
        [breakpoints.up('sm')]: {
            padding: spacing(3, 3, 1.5),
        },
    };
});

export const StyledDialogContent = styled(DialogContent)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        padding: spacing(1.5, 2.5),
        [breakpoints.up('sm')]: {
            padding: spacing(2, 3),
        },
    };
});

export const StyledFormStack = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        gap: spacing(1.5),
        paddingTop: spacing(1),
    };
}) as typeof Stack;

export const StyledFormRow = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        gap: spacing(1.5),
        [breakpoints.up('sm')]: {
            flexDirection: 'row',
            alignItems: 'flex-start',
        },
    };
});

export const StyledDialogActions = styled(DialogActions)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        flexDirection: 'column-reverse',
        alignItems: 'stretch',
        padding: spacing(1.5, 2.5, 2.5),
        gap: spacing(1.5),
        '& > :not(style) ~ :not(style)': {
            marginLeft: 0,
        },
        [breakpoints.up('sm')]: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'flex-end',
            padding: spacing(2, 3, 3),
        },
    };
});
