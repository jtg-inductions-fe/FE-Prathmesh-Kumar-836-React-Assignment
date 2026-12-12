import { Alert, alertClasses } from '@mui/material';
import { styled } from '@mui/material/styles';

import { LAYOUT } from '@constants';

export const StyledErrorAlert = styled(Alert)(({ theme: { spacing } }) => ({
    borderRadius: LAYOUT.borderRadius.md,
    alignItems: 'center',
    marginBlock: spacing(2),
    [`& .${alertClasses.message}`]: {
        flex: 1,
    },
    paddingInline: spacing(4),
    paddingBlock: spacing(3),
}));
