import { Alert, Box } from '@mui/material';
import { styled } from '@mui/material/styles';

import { LAYOUT } from '@constant';

export const ErrorRoot = styled(Box)(({ theme }) => ({
    width: '100%',
    paddingBlock: theme.spacing(2),
}));

export const StyledErrorAlert = styled(Alert)(({ theme }) => ({
    borderRadius: `${LAYOUT.BORDER_RADIUS.MD}px`,
    alignItems: 'center',
    '& .MuiAlert-message': {
        flex: 1,
    },
    paddingInline: theme.spacing(4),
    paddingBlock: theme.spacing(3),
}));
