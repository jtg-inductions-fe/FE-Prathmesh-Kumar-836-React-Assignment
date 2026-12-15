import { Container } from '@mui/material';
import { styled } from '@mui/material/styles';

import { LAYOUT } from '@constants';

export const StyledMainLayoutRoot = styled('div')(({ theme: { mixins } }) => ({
    ...mixins.flexColumn(),
    minHeight: '100vh',
}));

export const StyledMainContent = styled(Container)(
    ({ theme: { spacing, breakpoints } }) => ({
        maxWidth: LAYOUT.MAX_CONTENT_WIDTH,
        paddingBlock: spacing(4),
        paddingInline: spacing(4),
        [breakpoints.up('sm')]: {
            paddingBlock: spacing(5),
            paddingInline: spacing(6),
        },
        [breakpoints.up('md')]: {
            paddingBlock: spacing(6),
            paddingInline: spacing(8),
        },
    }),
) as typeof Container;
