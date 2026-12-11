import { useState } from 'react';

import type { MouseEvent } from 'react';
import { useNavigate } from 'react-router';

import type { HeaderContainerProps, HeaderItem } from '@components';
import { Header } from '@components';
import { HEADER_TEXT } from '@components';
import { ROUTES } from '@constants';

export const HeaderContainer = ({
    role,
    userName,
    cartItemCount = 0,
    onLogout,
}: HeaderContainerProps) => {
    const navigate = useNavigate();
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [accountMenuAnchor, setAccountMenuAnchor] =
        useState<HTMLElement | null>(null);

    const isOwner = role === 'owner';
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
        <Header
            text={{
                brandName: HEADER_TEXT.BRAND_NAME,
                logout: HEADER_TEXT.LOGOUT,
                aria: {
                    primaryNavigation: HEADER_TEXT.ARIA.PRIMARY_NAVIGATION,
                    openMenu: HEADER_TEXT.ARIA.OPEN_MENU,
                    cart: HEADER_TEXT.ARIA.CART,
                    accountMenu: HEADER_TEXT.ARIA.ACCOUNT_MENU,
                },
            }}
            isOwner={isOwner}
            roleLabel={HEADER_TEXT.ROLE_LABELS[role]}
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
