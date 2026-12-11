import { useState } from 'react';

import type { MouseEvent } from 'react';
import { useNavigate } from 'react-router';

import type { NavbarContainerProps, NavItem } from '@components';
import { Navbar } from '@components';
import { NAVBAR_TEXT } from '@components';
import { ROUTES } from '@constants';

export const NavbarContainer = ({
    role,
    userName,
    cartItemCount = 0,
    onLogout,
}: NavbarContainerProps) => {
    const navigate = useNavigate();
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [accountMenuAnchor, setAccountMenuAnchor] =
        useState<HTMLElement | null>(null);

    const isOwner = role === 'owner';
    const navItems: NavItem[] = [
        {
            label: isOwner
                ? NAVBAR_TEXT.NAV_LABELS.RESTAURANTS_OWNER
                : NAVBAR_TEXT.NAV_LABELS.RESTAURANTS_CUSTOMER,
            path: ROUTES.RESTAURANTS,
        },
        { label: NAVBAR_TEXT.NAV_LABELS.ORDERS, path: ROUTES.ORDERS },
        ...(isOwner
            ? [{ label: NAVBAR_TEXT.NAV_LABELS.COUPONS, path: ROUTES.COUPONS }]
            : []),
    ];

    const handleNavigate = (path: string) => {
        setDrawerOpen(false);
        void navigate(path);
    };

    const handleCartClick = () => {
        void navigate(ROUTES.CART);
    };

    const handleOpenAccountMenu = (event: MouseEvent<HTMLElement>) => {
        setAccountMenuAnchor(event.currentTarget);
    };

    const handleLogout = () => {
        setAccountMenuAnchor(null);
        onLogout?.();
    };

    return (
        <Navbar
            text={{
                brandName: NAVBAR_TEXT.BRAND_NAME,
                logout: NAVBAR_TEXT.LOGOUT,
                aria: {
                    primaryNavigation: NAVBAR_TEXT.ARIA.PRIMARY_NAVIGATION,
                    openMenu: NAVBAR_TEXT.ARIA.OPEN_MENU,
                    cart: NAVBAR_TEXT.ARIA.CART,
                    accountMenu: NAVBAR_TEXT.ARIA.ACCOUNT_MENU,
                },
            }}
            isOwner={isOwner}
            roleLabel={NAVBAR_TEXT.ROLE_LABELS[role]}
            userName={userName}
            userInitial={userName.trim().charAt(0).toUpperCase() || 'U'}
            cartItemCount={cartItemCount}
            navItems={navItems}
            brandPath={ROUTES.RESTAURANTS}
            isDrawerOpen={drawerOpen}
            accountMenuAnchor={accountMenuAnchor}
            onOpenDrawer={() => setDrawerOpen(true)}
            onCloseDrawer={() => setDrawerOpen(false)}
            onNavigate={handleNavigate}
            onCartClick={handleCartClick}
            onOpenAccountMenu={handleOpenAccountMenu}
            onCloseAccountMenu={() => setAccountMenuAnchor(null)}
            onLogout={handleLogout}
        />
    );
};
