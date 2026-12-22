import {
    DialogActions,
    DialogContent,
    DialogTitle,
    Paper,
    Stack,
    Typography,
} from '@mui/material';
import { styled } from '@mui/material/styles';

import { LAYOUT } from '@constants';

export const StyledDialogTitle = styled(DialogTitle)(
    ({ theme: { typography, spacing, breakpoints } }) => ({
        fontWeight: typography.fontWeightBold,
        padding: spacing(2.5, 2.5, 1),
        [breakpoints.up('sm')]: {
            padding: spacing(3, 3, 1),
        },
    }),
);

export const StyledDialogContent = styled(DialogContent)(
    ({ theme: { spacing, breakpoints } }) => ({
        padding: spacing(1.5, 2.5),
        [breakpoints.up('sm')]: {
            padding: spacing(2, 3),
        },
    }),
);

export const StyledDialogForm = styled(Stack)(() => ({
    minHeight: 0,
    overflow: 'hidden',
    flex: 1,
})) as typeof Stack;

export const StyledFormStack = styled(Stack)(({ theme: { spacing } }) => ({
    gap: spacing(2),
}));

export const StyledSubtitle = styled(Typography)(({ theme: { spacing } }) => ({
    marginBottom: spacing(1),
}));

export const StyledDayRow = styled(Paper)(
    ({ theme: { palette, spacing } }) => ({
        display: 'flex',
        flexDirection: 'column',
        gap: spacing(2),
        padding: spacing(2.5),
        borderRadius: LAYOUT.borderRadius.md,
        borderColor: palette.divider,
    }),
);

export const StyledDayHeader = styled(Stack)(() => ({
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
}));

export const StyledDayLabel = styled(Typography)(
    ({ theme: { typography } }) => ({
        fontWeight: typography.fontWeightBold,
    }),
);

export const StyledTimeFieldsRow = styled(Stack)(
    ({ theme: { spacing, breakpoints } }) => ({
        gap: spacing(2),
        [breakpoints.up('sm')]: {
            flexDirection: 'row',
            alignItems: 'flex-start',
        },
    }),
);

export const StyledDialogActions = styled(DialogActions)(
    ({ theme: { spacing, breakpoints } }) => ({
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
    }),
);
