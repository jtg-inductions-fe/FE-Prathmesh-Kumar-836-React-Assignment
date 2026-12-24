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

export const StyledAppBar = styled(AppBar)(({ theme }) => {
    const { palette } = theme;
    return {
        backgroundColor: palette.background.paper,
        color: palette.text.primary,
        borderBottom: `1px solid ${palette.divider}`,
    };
});

export const StyledToolbar = styled(Toolbar, {
    shouldForwardProp: (prop) => prop !== 'isCentered',
})<{ isCentered?: boolean }>(({ theme, isCentered }) => {
    const { spacing, breakpoints, mixins } = theme;
    return {
        ...(isCentered ? mixins.flexCenter() : mixins.flexBetween()),
        width: '100%',
        maxWidth: LAYOUT.MAX_CONTENT_WIDTH,
        marginInline: 'auto',
        minHeight: LAYOUT.HEADER_HEIGHT.DESKTOP,
        paddingInline: spacing(2),
        gap: spacing(3),
        [breakpoints.up('sm')]: {
            paddingInline: spacing(4),
        },
        [breakpoints.up('md')]: {
            paddingInline: spacing(6),
        },
    };
});

export const StyledToolbarGroup = styled(Stack, {
    shouldForwardProp: (prop) => prop !== 'hasStartPadding',
})<{ hasStartPadding?: boolean }>(({ theme, hasStartPadding }) => {
    const { spacing, breakpoints, mixins } = theme;
    return {
        ...mixins.flexCenter(),
        flexDirection: 'row',
        gap: spacing(2),
        ...(hasStartPadding && {
            paddingInlineStart: 0,
            [breakpoints.up('sm')]: {
                paddingInlineStart: spacing(2),
            },
        }),
    };
});

export const StyledMobileMenuButton = styled(IconButton)(({ theme }) => {
    const { breakpoints } = theme;
    return {
        [breakpoints.up('sm')]: {
            display: 'none',
        },
    };
});

export const StyledBrandLink = styled(NavLink)(({ theme }) => {
    const { breakpoints, spacing, typography, palette, mixins } = theme;
    return {
        ...mixins.flexAlignCenter(),
        display: 'inline-flex',
        gap: spacing(2),
        textDecoration: 'none',
        color: palette.primary.main,
        fontWeight: typography.fontWeightBold,
        fontSize: typography.pxToRem(18),
        [breakpoints.up('sm')]: {
            fontSize: typography.pxToRem(20),
        },
    };
});

export const StyledBrandIconBadge = styled(Avatar)<AvatarProps<'span'>>(({
    theme,
}) => {
    const { palette, typography } = theme;
    return {
        width: typography.pxToRem(30),
        height: typography.pxToRem(30),
        backgroundColor: palette.primary.main,
        color: palette.primary.contrastText,
    };
});

export const StyledDesktopNav = styled(Stack)<StackProps<'nav'>>(({
    theme,
}) => {
    const { breakpoints, spacing } = theme;
    return {
        display: 'none',
        flexDirection: 'row',
        alignItems: 'center',
        [breakpoints.up('sm')]: {
            display: 'flex',
            columnGap: spacing(6),
        },
    };
});

export const StyledNavLink = styled(NavLink)(({ theme }) => {
    const { spacing, typography, palette } = theme;
    return {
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
    };
});

export const StyledDrawerContent = styled(Stack)(({ theme }) => {
    const { spacing, typography } = theme;
    return {
        width: typography.pxToRem(260),
        padding: spacing(4),
        gap: spacing(2),
    };
});
