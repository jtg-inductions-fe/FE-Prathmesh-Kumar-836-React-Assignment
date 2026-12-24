import {
    DialogActions,
    DialogContent,
    DialogTitle,
    Paper,
    Stack,
    Typography,
} from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledDialogTitle = styled(DialogTitle)(({ theme }) => {
    const { typography, spacing, breakpoints } = theme;
    return {
        fontWeight: typography.fontWeightBold,
        padding: spacing(2.5, 2.5, 1),
        [breakpoints.up('sm')]: {
            padding: spacing(3, 3, 1),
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

export const StyledDialogForm = styled(Stack)(() => ({
    minHeight: 0,
    overflow: 'hidden',
    flex: 1,
})) as typeof Stack;

export const StyledFormStack = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        gap: spacing(2),
    };
});

export const StyledSubtitle = styled(Typography)(({ theme }) => {
    const { spacing } = theme;
    return {
        marginBottom: spacing(1),
    };
});

export const StyledDayRow = styled(Paper)(({ theme }) => {
    const { palette, spacing, shape } = theme;
    return {
        display: 'flex',
        flexDirection: 'column',
        gap: spacing(2),
        padding: spacing(2.5),
        borderRadius: shape.md,
        borderColor: palette.divider,
    };
});

export const StyledDayHeader = styled(Stack)(() => ({
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
}));

export const StyledDayLabel = styled(Typography)(({ theme }) => {
    const { typography } = theme;
    return {
        fontWeight: typography.fontWeightBold,
    };
});

export const StyledTimeFieldsRow = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        gap: spacing(2),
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
