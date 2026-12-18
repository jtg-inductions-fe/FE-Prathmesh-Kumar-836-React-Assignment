import { Alert, alertClasses } from '@mui/material';
import { styled } from '@mui/material/styles';

import { LAYOUT } from '@constants';

export const StyledErrorAlert = styled(Alert)(({ theme }) => {
    const { spacing } = theme;
    return {
        borderRadius: LAYOUT.borderRadius.md,
        alignItems: 'center',
        marginBlock: spacing(2),
        [`& .${alertClasses.message}`]: {
            flex: 1,
        },
        paddingInline: spacing(4),
        paddingBlock: spacing(3),
    };
});
