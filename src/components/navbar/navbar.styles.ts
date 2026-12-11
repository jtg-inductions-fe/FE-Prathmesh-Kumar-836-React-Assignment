import { NavLink } from 'react-router';

import { AppBar, Box, Chip, IconButton, Toolbar } from '@mui/material';
import { styled } from '@mui/material/styles';

import { COLORS } from '@constants';

export const StyledAppBar = styled(AppBar)(({ theme: { palette } }) => ({
    backgroundColor: palette.background.paper,
    color: palette.text.primary,
    borderBottom: `1px solid ${palette.divider}`,
    boxShadow: 'none',
}));

export const StyledToolbar = styled(Toolbar)(
    ({ theme: { spacing, layout, breakpoints, mixins } }) => ({
        ...mixins.flexBox({ justifyContent: 'space-between' }),
        width: '100%',
        maxWidth: layout.MAX_CONTENT_WIDTH,
        marginInline: 'auto',
        minHeight: layout.HEADER_HEIGHT.MOBILE,
        paddingInline: spacing(4),
        gap: spacing(3),
        [breakpoints.up('sm')]: {
            paddingInline: spacing(6),
        },
        [breakpoints.up('md')]: {
            minHeight: layout.HEADER_HEIGHT.DESKTOP,
            paddingInline: spacing(8),
        },
    }),
);

export const LeftGroup = styled(Box)(({ theme: { spacing, mixins } }) => ({
    ...mixins.flexBox(),
    gap: spacing(2),
}));

export const BrandLink = styled(NavLink)(
    ({ theme: { spacing, typography, palette, breakpoints } }) => ({
        display: 'inline-flex',
        alignItems: 'center',
        gap: spacing(2),
        textDecoration: 'none',
        color: palette.primary.main,
        fontWeight: typography.fontWeightBold,
        fontSize: typography.pxToRem(18),
        [breakpoints.up('sm')]: {
            fontSize: typography.pxToRem(20),
        },
    }),
);

export const BrandIconBadge = styled(Box)(
    ({ theme: { palette, layout, typography } }) => ({
        width: typography.pxToRem(30),
        height: typography.pxToRem(30),
        borderRadius: layout.borderRadius.pill,
        backgroundColor: palette.primary.main,
        color: palette.primary.contrastText,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
    }),
);

export const DesktopNav = styled('nav')(
    ({ theme: { spacing, breakpoints } }) => ({
        display: 'none',
        alignItems: 'center',
        gap: spacing(4),
        [breakpoints.up('sm')]: {
            display: 'flex',
        },
        [breakpoints.up('md')]: {
            gap: spacing(6),
        },
    }),
);

export const StyledNavLink = styled(NavLink)(
    ({ theme: { spacing, typography, palette } }) => ({
        textDecoration: 'none',
        color: palette.text.secondary,
        fontWeight: typography.fontWeightMedium,
        fontSize: typography.pxToRem(14),
        paddingBlock: spacing(2),
        transition: 'color 150ms ease',
        '&:hover': {
            color: palette.text.primary,
        },
        '&.active': {
            color: palette.primary.main,
            textDecoration: 'underline',
            textDecorationThickness: '2px',
            textUnderlineOffset: spacing(2),
        },
    }),
);

export const RightGroup = styled(Box)(
    ({ theme: { spacing, breakpoints } }) => ({
        display: 'flex',
        alignItems: 'center',
        gap: spacing(2),
        [breakpoints.up('sm')]: {
            gap: spacing(3),
        },
    }),
);

export const MobileMenuButton = styled(IconButton)(
    ({ theme: { breakpoints } }) => ({
        display: 'inline-flex',
        [breakpoints.up('sm')]: {
            display: 'none',
        },
    }),
);

export const RoleChip = styled(Chip, {
    shouldForwardProp: (prop) => prop !== 'isOwner',
})<{ isOwner: boolean }>(({ theme: { typography, breakpoints }, isOwner }) => ({
    display: 'none',
    fontWeight: typography.fontWeightMedium,
    fontSize: typography.pxToRem(12),
    backgroundColor: isOwner ? COLORS.PRIMARY.TINT : COLORS.BACKGROUND.SUBTLE,
    color: isOwner ? COLORS.PRIMARY.DARK : COLORS.TEXT.PRIMARY,
    [breakpoints.up('md')]: {
        display: 'inline-flex',
    },
}));

export const DrawerContent = styled(Box)(
    ({ theme: { spacing, typography } }) => ({
        width: typography.pxToRem(260),
        padding: spacing(4),
        display: 'flex',
        flexDirection: 'column',
        gap: spacing(2),
    }),
);
