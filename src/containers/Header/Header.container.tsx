import { type MouseEvent, useState } from 'react';

import { NavLink } from 'react-router';

import RestaurantIcon from '@mui/icons-material/Restaurant';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import {
    Avatar,
    Badge,
    Divider,
    IconButton,
    Menu,
    MenuItem,
} from '@mui/material';

import { Header, type HeaderItem } from '@components';
import { ROUTES } from '@constants';
import { useAppDispatch, useAppSelector } from '@hooks';
import { logout } from '@slices';
import { getFirstWord } from '@utils';

import { HEADER_TEXT } from './Header.constants';

export const HeaderContainer = () => {
    const dispatch = useAppDispatch();
    const { isAuthenticated, currentUser } = useAppSelector(
        (state) => state.auth,
    );
    const { items: cartItems } = useAppSelector((state) => state.cart);

    const role = currentUser?.role ?? 'customer';
    const userName = currentUser?.name ?? '';
    const cartItemCount = cartItems.reduce(
        (sum, item) => sum + item.quantity,
        0,
    );

    const [accountMenuAnchor, setAccountMenuAnchor] =
        useState<HTMLElement | null>(null);

    const isOwner = role === 'owner';
    const profileGreeting = HEADER_TEXT.PROFILE_GREETING(
        getFirstWord(userName),
    );
    const userInitial = userName.trim().charAt(0).toUpperCase() || 'U';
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

    const handleOpenAccountMenu = (event: MouseEvent<HTMLElement>) => {
        setAccountMenuAnchor(event.currentTarget);
    };

    const handleCloseAccountMenu = () => {
        setAccountMenuAnchor(null);
    };

    const handleLogout = () => {
        setAccountMenuAnchor(null);
        dispatch(logout());
    };

    const actions = (
        <>
            {!isOwner && (
                <IconButton
                    component={NavLink}
                    to={ROUTES.CART}
                    aria-label={HEADER_TEXT.ARIA.CART}
                >
                    <Badge badgeContent={cartItemCount} color="primary">
                        <ShoppingCartOutlinedIcon />
                    </Badge>
                </IconButton>
            )}

            <IconButton
                aria-label={HEADER_TEXT.ARIA.ACCOUNT_MENU}
                onClick={handleOpenAccountMenu}
                size="small"
            >
                <Avatar>{userInitial}</Avatar>
            </IconButton>

            <Menu
                anchorEl={accountMenuAnchor}
                open={Boolean(accountMenuAnchor)}
                onClose={handleCloseAccountMenu}
            >
                <MenuItem disabled>{profileGreeting}</MenuItem>
                <Divider />
                <MenuItem onClick={handleLogout}>{HEADER_TEXT.LOGOUT}</MenuItem>
            </Menu>
        </>
    );

    return (
        <Header
            brandName={HEADER_TEXT.BRAND_NAME}
            brandPath={isAuthenticated ? ROUTES.RESTAURANTS : ROUTES.AUTH}
            brandIcon={<RestaurantIcon fontSize="small" />}
            navItems={isAuthenticated ? navItems : []}
            actions={isAuthenticated ? actions : undefined}
            primaryNavAriaLabel={HEADER_TEXT.ARIA.PRIMARY_NAVIGATION}
            openMenuAriaLabel={HEADER_TEXT.ARIA.OPEN_MENU}
        />
    );
};
