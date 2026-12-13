import { Paper, Tab, Typography } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

import { LAYOUT } from '@constants';

export const AuthPageRoot = styled('div')(({ theme: { palette } }) => ({
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: palette.background.default,
}));

export const AuthMain = styled('main')(({ theme: { spacing } }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    padding: spacing(4),
}));

export const AuthSplitCard = styled(Paper)(
    ({ theme: { palette, typography, breakpoints } }) => ({
        width: '100%',
        maxWidth: typography.pxToRem(460),
        overflow: 'hidden',
        borderRadius: LAYOUT.borderRadius.lg,
        border: `1px solid ${palette.divider}`,
        boxShadow: `0 8px 24px ${alpha(palette.secondary.dark, 0.08)}, 0 2px 6px ${alpha(palette.secondary.dark, 0.04)}`,
        display: 'grid',
        gridTemplateColumns: '1fr',
        [breakpoints.up('md')]: {
            maxWidth: typography.pxToRem(920),
            gridTemplateColumns: '1.05fr 1fr',
        },
    }),
);

export const AuthHeroPanel = styled('div', {
    shouldForwardProp: (prop) => prop !== 'imageUrl',
})<{ imageUrl: string }>(
    ({ theme: { palette, spacing, typography, breakpoints }, imageUrl }) => ({
        display: 'none',
        position: 'relative',
        minHeight: typography.pxToRem(520),
        padding: spacing(8),
        backgroundImage: `linear-gradient(180deg, ${alpha(palette.secondary.dark, 0.72)} 0%, ${alpha(palette.secondary.dark, 0.35)} 55%, ${alpha(palette.secondary.dark, 0.55)} 100%), url(${imageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: palette.common.white,
        [breakpoints.up('md')]: {
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
        },
    }),
);

export const AuthHeroTitle = styled(Typography)(
    ({ theme: { typography } }) => ({
        fontWeight: typography.fontWeightBold,
        lineHeight: 1.25,
    }),
);

export const AuthMobileTitle = styled(Typography)(
    ({ theme: { palette, typography, breakpoints } }) => ({
        color: palette.text.primary,
        fontWeight: typography.fontWeightBold,
        lineHeight: 1.25,
        [breakpoints.up('md')]: {
            display: 'none',
        },
    }),
);

export const AuthFormPanel = styled('div')(
    ({ theme: { spacing, breakpoints } }) => ({
        padding: spacing(5),
        display: 'flex',
        flexDirection: 'column',
        gap: spacing(4),
        [breakpoints.up('sm')]: {
            padding: spacing(6),
        },
    }),
);

export const AuthFormTab = styled(Tab)(() => ({
    borderRadius: LAYOUT.borderRadius.sm,
}));

export const AuthForm = styled('form')(({ theme: { spacing } }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: spacing(4),
}));
