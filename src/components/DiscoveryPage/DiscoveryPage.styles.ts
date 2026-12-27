import { Stack } from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledDiscoveryRoot = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        gap: spacing(4),
        [breakpoints.up('md')]: {
            gap: spacing(6),
        },
    };
});

export const StyledItemsGrid = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: spacing(4),
        [breakpoints.up('sm')]: {
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
        },
        [breakpoints.up('md')]: {
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: spacing(6),
        },
    };
});
