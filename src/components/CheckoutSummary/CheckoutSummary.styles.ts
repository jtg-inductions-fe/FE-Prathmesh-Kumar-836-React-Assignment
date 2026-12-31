import { Button, Card, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';

import { LAYOUT } from '@constants';

export const StyledSummaryCard = styled(Card)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        display: 'flex',
        flexDirection: 'column',
        gap: spacing(2.5),
        padding: spacing(3),
        [breakpoints.up('md')]: {
            padding: spacing(3.5),
            position: 'sticky',
            top: `calc(${LAYOUT.HEADER_HEIGHT.DESKTOP} + ${spacing(3)})`,
        },
    };
});

export const StyledSummaryRow = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: spacing(2),
    };
});

export const StyledSummaryLabelGroup = styled(Stack)(({ theme }) => {
    const { spacing } = theme;
    return {
        gap: spacing(0.25),
    };
});

export const StyledSummaryActions = styled(Stack)(({ theme }) => {
    const { spacing, breakpoints } = theme;
    return {
        gap: spacing(1.5),
        marginTop: spacing(0.5),
        [breakpoints.up('sm')]: {
            flexDirection: 'row-reverse',
        },
        [breakpoints.up('md')]: {
            flexDirection: 'column',
        },
    };
});

export const StyledActionLinkButton = styled(Button)(
    () => ({}),
) as typeof Button;
