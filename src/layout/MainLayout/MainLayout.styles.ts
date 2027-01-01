import { Container, type ContainerProps, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';

import { LAYOUT } from '@constants';

export const StyledMainLayoutRoot = styled(Stack)({
    minHeight: '100dvh',
});

export const StyledMainContent = styled(Container)<ContainerProps<'main'>>(({
    theme,
}) => {
    const { breakpoints, spacing } = theme;
    return {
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
    };
});
