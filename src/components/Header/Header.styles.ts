import { NavLink } from 'react-router';

import {
    AppBar,
    Avatar,
    type AvatarProps,
    IconButton,
    Stack,
    type StackProps,
    Toolbar,
} from '@mui/material';
import { styled } from '@mui/material/styles';

import { LAYOUT } from '@constants';

export const StyledAppBar = styled(AppBar)(({ theme: { palette } }) => ({
    backgroundColor: palette.background.paper,
    color: palette.text.primary,
    borderBottom: `1px solid ${palette.divider}`,
}));

export const StyledToolbar = styled(Toolbar)(
    ({ theme: { spacing, breakpoints, mixins } }) => ({
        ...mixins.flexBox({ justifyContent: 'space-between' }),
        width: '100%',
        maxWidth: LAYOUT.MAX_CONTENT_WIDTH,
        marginInline: 'auto',
        minHeight: LAYOUT.HEADER_HEIGHT.DESKTOP,
        paddingInline: spacing(3),
        gap: spacing(3),
        [breakpoints.up('sm')]: {
            paddingInline: spacing(4),
        },
        [breakpoints.up('md')]: {
            paddingInline: spacing(6),
        },
    }),
);

export const ToolbarGroup = styled(Stack)(({ theme: { spacing, mixins } }) => ({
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

export const BrandIconBadge = styled(Avatar)<AvatarProps<'span'>>(
    ({ theme: { palette, typography } }) => ({
        width: typography.pxToRem(30),
        height: typography.pxToRem(30),
        backgroundColor: palette.primary.main,
        color: palette.primary.contrastText,
    }),
);

export const DesktopNav = styled(Stack)<StackProps<'nav'>>(
    ({ theme: { breakpoints, spacing } }) => ({
        display: 'none',
        flexDirection: 'row',
        alignItems: 'center',
        [breakpoints.up('sm')]: {
            display: 'flex',
            columnGap: spacing(6),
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

export const MobileMenuButton = styled(IconButton)(
    ({ theme: { breakpoints } }) => ({
        [breakpoints.up('sm')]: {
            display: 'none',
        },
    }),
);

export const DrawerContent = styled(Stack)(
    ({ theme: { spacing, typography } }) => ({
        width: typography.pxToRem(260),
        padding: spacing(4),
        gap: spacing(2),
    }),
);
