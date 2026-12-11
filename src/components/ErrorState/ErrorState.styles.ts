import { Alert, alertClasses } from '@mui/material';
import { styled } from '@mui/material/styles';

import { LAYOUT } from '@constants';

export const ErrorRoot = styled('div')(({ theme: { spacing } }) => ({
    paddingBlock: spacing(2),
}));

export const StyledErrorAlert = styled(Alert)(({ theme: { spacing } }) => ({
    borderRadius: LAYOUT.borderRadius.md,
    alignItems: 'center',
    [`& .${alertClasses.message}`]: {
        flex: 1,
    },
    paddingInline: spacing(4),
    paddingBlock: spacing(3),
}));
