import { styled } from '@mui/material/styles';

import { LAYOUT } from '@constant';

export const StyledPageContainer = styled('main', {
    shouldForwardProp: (prop) => prop !== 'maxContentWidth',
})<{ maxContentWidth?: number | string }>(({ theme, maxContentWidth }) => ({
    width: '100%',
    maxWidth: maxContentWidth ?? LAYOUT.MAX_CONTENT_WIDTH,
    marginInline: 'auto',
    padding: `${theme.spacing(4)} ${theme.spacing(4)}`,
    [theme.breakpoints.up('sm')]: {
        padding: `${theme.spacing(5)} ${theme.spacing(6)}`,
    },
    [theme.breakpoints.up('md')]: {
        padding: `${theme.spacing(6)} ${theme.spacing(8)}`,
    },
}));
