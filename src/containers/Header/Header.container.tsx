import { type MouseEvent, useState } from 'react';

import { NavLink } from 'react-router';

import {
    Menu as MenuIcon,
    Restaurant,
    ShoppingCartOutlined,
} from '@mui/icons-material';
import {
    Avatar,
    Badge,
    Divider,
    Drawer,
    IconButton,
    List,
    ListItemButton,
    ListItemText,
    Menu,
    MenuItem,
    Stack,
} from '@mui/material';

import { ROUTES } from '@constants';
import { useAppDispatch, useAppSelector } from '@hooks';
import { logout } from '@slices';
import { getFirstWord } from '@utils';

import { HEADER_TEXT } from './Header.constants';
import {
    StyledAppBar,
    StyledBrandIconBadge,
    StyledBrandLink,
    StyledDesktopNav,
    StyledDrawerContent,
    StyledHeaderBrandGroup,
    StyledMobileMenuButton,
    StyledNavLink,
    StyledToolbar,
} from './Header.styles';
import type { HeaderItem } from './Header.types';

/**
 * Connected application navigation bar with role-based links, mobile drawer, cart indicator, and account menu.
 */
export const HeaderContainer = () => {
    // Hooks
    const dispatch = useAppDispatch();
    const { isAuthenticated, currentUser } = useAppSelector(
        (state) => state.auth,
    );
    const { items: cartItems } = useAppSelector((state) => state.cart);

    // States
    const [accountMenuAnchor, setAccountMenuAnchor] =
        useState<HTMLElement | null>(null);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    // Local variables
    const role = currentUser?.role ?? 'customer';
    const userName = currentUser?.name ?? '';
    const cartItemCount = cartItems.reduce(
        (sum, item) => sum + item.quantity,
        0,
    );
    const isOwner = role === 'owner';
    const profileGreeting = HEADER_TEXT.PROFILE_GREETING(
        getFirstWord(userName),
    );
    const userInitial =
        userName.trim().charAt(0).toUpperCase() ||
        HEADER_TEXT.DEFAULT_USER_INITIAL;
    const navItems: HeaderItem[] = [
        {
            label: isOwner
                ? HEADER_TEXT.NAV_LABELS.RESTAURANTS_OWNER
                : HEADER_TEXT.NAV_LABELS.RESTAURANTS_CUSTOMER,
            path: ROUTES.RESTAURANTS,
        },
        { label: HEADER_TEXT.NAV_LABELS.ORDERS, path: ROUTES.ORDERS },
        ...(isOwner
            ? [{ label: HEADER_TEXT.NAV_LABELS.COUPONS, path: ROUTES.COUPONS }]
            : []),
    ];

    // Handlers
    const handleDrawerOpen = () => setIsDrawerOpen(true);
    const handleDrawerClose = () => setIsDrawerOpen(false);

    const handleOpenAccountMenu = (event: MouseEvent<HTMLElement>) => {
        setAccountMenuAnchor(event.currentTarget);
    };

    const handleCloseAccountMenu = () => {
        setAccountMenuAnchor(null);
    };

    const handleLogout = () => {
        setAccountMenuAnchor(null);
        setIsDrawerOpen(false);
        dispatch(logout());
    };

    const renderBrand = (handleClick?: () => void) => (
        <StyledBrandLink
            to={isAuthenticated ? ROUTES.RESTAURANTS : ROUTES.AUTH}
            onClick={handleClick}
        >
            <StyledBrandIconBadge>
                <Restaurant fontSize="small" />
            </StyledBrandIconBadge>
            {HEADER_TEXT.BRAND_NAME}
        </StyledBrandLink>
    );

    return (
        <>
            <StyledAppBar position="sticky" elevation={0}>
                <StyledToolbar>
                    <StyledHeaderBrandGroup>
                        {isAuthenticated && (
                            <StyledMobileMenuButton
                                size="small"
                                aria-label={HEADER_TEXT.ARIA.OPEN_MENU}
                                onClick={handleDrawerOpen}
                            >
                                <MenuIcon />
                            </StyledMobileMenuButton>
                        )}

                        {renderBrand()}
                    </StyledHeaderBrandGroup>

                    {isAuthenticated && (
                        <>
                            <StyledDesktopNav
                                component="nav"
                                aria-label={HEADER_TEXT.ARIA.PRIMARY_NAVIGATION}
                            >
                                {navItems.map((item) => (
                                    <StyledNavLink
                                        key={item.path}
                                        to={item.path}
                                    >
                                        {item.label}
                                    </StyledNavLink>
                                ))}
                            </StyledDesktopNav>

                            <Stack
                                direction="row"
                                alignItems="center"
                                spacing={2}
                            >
                                {!isOwner && (
                                    <IconButton
                                        component={NavLink}
                                        to={ROUTES.CART}
                                        aria-label={HEADER_TEXT.ARIA.CART}
                                    >
                                        <Badge
                                            badgeContent={cartItemCount}
                                            color="primary"
                                        >
                                            <ShoppingCartOutlined />
                                        </Badge>
                                    </IconButton>
                                )}

                                <IconButton
                                    aria-label={HEADER_TEXT.ARIA.ACCOUNT_MENU}
                                    aria-controls={
                                        accountMenuAnchor
                                            ? 'account-menu'
                                            : undefined
                                    }
                                    aria-haspopup="true"
                                    aria-expanded={Boolean(accountMenuAnchor)}
                                    onClick={handleOpenAccountMenu}
                                    size="small"
                                >
                                    <Avatar>{userInitial}</Avatar>
                                </IconButton>

                                <Menu
                                    id="account-menu"
                                    anchorEl={accountMenuAnchor}
                                    open={Boolean(accountMenuAnchor)}
                                    onClose={handleCloseAccountMenu}
                                >
                                    <MenuItem disabled>
                                        {profileGreeting}
                                    </MenuItem>
                                    <Divider />
                                    <MenuItem onClick={handleLogout}>
                                        {HEADER_TEXT.LOGOUT}
                                    </MenuItem>
                                </Menu>
                            </Stack>
                        </>
                    )}
                </StyledToolbar>
            </StyledAppBar>

            {isAuthenticated && (
                <Drawer
                    anchor="left"
                    open={isDrawerOpen}
                    onClose={handleDrawerClose}
                >
                    <StyledDrawerContent>
                        {renderBrand(handleDrawerClose)}
                        <Divider />
                        <List>
                            {navItems.map((item) => (
                                <ListItemButton
                                    key={item.path}
                                    component={NavLink}
                                    to={item.path}
                                    onClick={handleDrawerClose}
                                >
                                    <ListItemText primary={item.label} />
                                </ListItemButton>
                            ))}
                        </List>
                    </StyledDrawerContent>
                </Drawer>
            )}
        </>
    );
};
