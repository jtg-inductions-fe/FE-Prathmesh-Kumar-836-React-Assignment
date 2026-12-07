import { NavLink } from 'react-router';

import { AppBar, Box, Chip, IconButton, Toolbar } from '@mui/material';
import { styled } from '@mui/material/styles';

import { COLORS, LAYOUT } from '@constant';

export const StyledAppBar = styled(AppBar)(({ theme }) => ({
    backgroundColor: theme.palette.background.paper,
    color: theme.palette.text.primary,
    borderBottom: `1px solid ${COLORS.DIVIDER}`,
    boxShadow: 'none',
}));

export const StyledToolbar = styled(Toolbar)(({ theme }) => ({
    width: '100%',
    maxWidth: LAYOUT.MAX_CONTENT_WIDTH,
    marginInline: 'auto',
    minHeight: LAYOUT.HEADER_HEIGHT.MOBILE,
    paddingInline: theme.spacing(4),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(3),
    [theme.breakpoints.up('sm')]: {
        paddingInline: theme.spacing(6),
    },
    [theme.breakpoints.up('md')]: {
        minHeight: LAYOUT.HEADER_HEIGHT.DESKTOP,
        paddingInline: theme.spacing(8),
    },
}));

export const LeftGroup = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(2),
}));

export const BrandLink = styled(NavLink)(({ theme }) => ({
    display: 'inline-flex',
    alignItems: 'center',
    gap: theme.spacing(2),
    textDecoration: 'none',
    color: theme.palette.primary.main,
    fontWeight: 700,
    fontSize: theme.typography.pxToRem(18),
    letterSpacing: '-0.02em',
    [theme.breakpoints.up('sm')]: {
        fontSize: theme.typography.pxToRem(20),
    },
}));

export const BrandIconBadge = styled(Box)(({ theme }) => ({
    width: 30,
    height: 30,
    borderRadius: LAYOUT.BORDER_RADIUS.PILL,
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
}));

export const DesktopNav = styled('nav')(({ theme }) => ({
    display: 'none',
    alignItems: 'center',
    gap: theme.spacing(4),
    [theme.breakpoints.up('sm')]: {
        display: 'flex',
    },
    [theme.breakpoints.up('md')]: {
        gap: theme.spacing(6),
    },
}));

export const StyledNavLink = styled(NavLink)(({ theme }) => ({
    position: 'relative',
    textDecoration: 'none',
    color: theme.palette.text.secondary,
    fontWeight: 500,
    fontSize: theme.typography.pxToRem(14),
    paddingBlock: theme.spacing(2),
    transition: 'color 150ms ease',
    '&:hover': {
        color: theme.palette.text.primary,
    },
    '&.active': {
        color: theme.palette.primary.main,
        fontWeight: 600,
        '&::after': {
            content: '""',
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: -2,
            height: 2,
            backgroundColor: theme.palette.primary.main,
            borderRadius: LAYOUT.BORDER_RADIUS.PILL,
        },
    },
}));

export const RightGroup = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(2),
    [theme.breakpoints.up('sm')]: {
        gap: theme.spacing(3),
    },
}));

export const MobileMenuButton = styled(IconButton)(({ theme }) => ({
    display: 'inline-flex',
    [theme.breakpoints.up('sm')]: {
        display: 'none',
    },
}));

export const RoleChip = styled(Chip, {
    shouldForwardProp: (prop) => prop !== 'isOwner',
})<{ isOwner: boolean }>(({ theme, isOwner }) => ({
    display: 'none',
    fontWeight: 600,
    fontSize: theme.typography.pxToRem(12),
    backgroundColor: isOwner ? COLORS.PRIMARY.TINT : COLORS.BACKGROUND.SUBTLE,
    color: isOwner ? COLORS.PRIMARY.DARK : COLORS.TEXT.PRIMARY,
    [theme.breakpoints.up('md')]: {
        display: 'inline-flex',
    },
}));

export const DrawerContent = styled(Box)(({ theme }) => ({
    width: 260,
    padding: theme.spacing(4),
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
}));
