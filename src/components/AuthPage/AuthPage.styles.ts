import { Paper, Tab, Typography } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

import { LAYOUT } from '@constants';

export const StyledAuthPageRoot = styled('div')(
    ({ theme: { palette, mixins } }) => ({
        ...mixins.flexColumn(),
        minHeight: '100vh',
        backgroundColor: palette.background.default,
    }),
);

export const StyledAuthMain = styled('main')(
    ({ theme: { spacing, mixins } }) => ({
        ...mixins.flexCenter(),
        flex: 1,
        padding: spacing(4),
    }),
);

export const StyledAuthSplitCard = styled(Paper)(
    ({ theme: { palette, typography, breakpoints } }) => ({
        width: '100%',
        maxWidth: typography.pxToRem(460),
        minHeight: typography.pxToRem(675),
        overflow: 'hidden',
        borderRadius: LAYOUT.borderRadius.lg,
        border: `1px solid ${palette.divider}`,
        boxShadow: `0 8px 24px ${alpha(palette.secondary.dark, 0.08)}, 0 2px 6px ${alpha(palette.secondary.dark, 0.04)}`,
        display: 'grid',
        gridTemplateColumns: '1fr',
        [breakpoints.up('sm')]: {
            minHeight: typography.pxToRem(620),
        },
        [breakpoints.up('md')]: {
            maxWidth: typography.pxToRem(920),
            gridTemplateColumns: '1.05fr 1fr',
        },
    }),
);

export const StyledAuthHeroPanel = styled('div', {
    shouldForwardProp: (prop) => prop !== 'imageUrl',
})<{ imageUrl: string }>(
    ({ theme: { palette, spacing, breakpoints, mixins }, imageUrl }) => ({
        display: 'none',
        position: 'relative',
        padding: spacing(8),
        backgroundImage: `linear-gradient(180deg, ${alpha(palette.secondary.dark, 0.72)} 0%, ${alpha(palette.secondary.dark, 0.35)} 55%, ${alpha(palette.secondary.dark, 0.55)} 100%), url(${imageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: palette.common.white,
        [breakpoints.up('md')]: {
            ...mixins.flexColumn(),
            justifyContent: 'center',
        },
    }),
);

export const StyledAuthHeroTitle = styled(Typography)(
    ({ theme: { typography } }) => ({
        fontWeight: typography.fontWeightBold,
        lineHeight: 1.25,
    }),
);

export const StyledAuthFormPanel = styled('div')(
    ({ theme: { spacing, breakpoints, mixins } }) => ({
        ...mixins.flexColumn(),
        padding: spacing(5),
        gap: spacing(4),
        [breakpoints.up('sm')]: {
            padding: spacing(6),
        },
    }),
);

export const StyledAuthFormTab = styled(Tab)(() => ({
    borderRadius: LAYOUT.borderRadius.sm,
}));

export const StyledAuthForm = styled('form')(
    ({ theme: { spacing, mixins } }) => ({
        ...mixins.flexColumn(),
        flex: 1,
        justifyContent: 'flex-start',
        gap: spacing(2.5),
    }),
);
