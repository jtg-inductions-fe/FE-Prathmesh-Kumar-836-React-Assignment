import { Alert } from '@mui/material';
import { styled } from '@mui/material/styles';

import { LAYOUT } from '@constants';

export const StyledFeedbackAlert = styled(Alert)(() => ({
    width: '100%',
    borderRadius: LAYOUT.borderRadius.md,
}));
