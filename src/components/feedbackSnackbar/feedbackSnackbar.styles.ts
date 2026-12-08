import { Alert } from '@mui/material';
import { styled } from '@mui/material/styles';

import { LAYOUT } from '@constant';

export const StyledFeedbackAlert = styled(Alert)(() => ({
    width: '100%',
    borderRadius: `${LAYOUT.BORDER_RADIUS.MD}px`,
}));
