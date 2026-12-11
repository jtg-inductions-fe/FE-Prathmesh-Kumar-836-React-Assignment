import { styled } from '@mui/material/styles';

import { LAYOUT } from '@constants';

export const StyledPageContainer = styled('main', {
    shouldForwardProp: (prop) => prop !== 'maxContentWidth',
})<{ maxContentWidth?: number | string }>(
    ({ theme: { spacing, breakpoints }, maxContentWidth }) => ({
        width: '100%',
        maxWidth: maxContentWidth ?? LAYOUT.MAX_CONTENT_WIDTH,
        marginInline: 'auto',
        padding: `${spacing(4)} ${spacing(4)}`,
        [breakpoints.up('sm')]: {
            padding: `${spacing(5)} ${spacing(6)}`,
        },
        [breakpoints.up('md')]: {
            padding: `${spacing(6)} ${spacing(8)}`,
        },
    }),
);
