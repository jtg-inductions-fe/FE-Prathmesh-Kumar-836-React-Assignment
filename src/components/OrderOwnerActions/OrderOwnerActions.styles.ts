import { Stack } from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledOwnerActionsRow = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        flexDirection: 'column',
        alignItems: 'stretch',
        gap: spacing(1.25),
        [breakpoints.up('sm')]: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            gap: spacing(1.5),
        },
    };
});

export const StyledActionHintGroup = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        alignItems: 'center',
        gap: spacing(0.5),
    };
});
