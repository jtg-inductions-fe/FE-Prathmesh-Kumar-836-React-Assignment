import { useState } from 'react';

import type { MouseEvent } from 'react';

import { Header, type HeaderItem } from '@components';
import { ROUTES } from '@constants';

import { HEADER_TEXT } from './Header.constants';
import type { HeaderContainerProps } from './Header.types';

export const HeaderContainer = ({
    role,
    userName,
    cartItemCount = 0,
    onLogout,
}: HeaderContainerProps) => {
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
            cartPath={ROUTES.CART}
            isDrawerOpen={drawerOpen}
            accountMenuAnchor={accountMenuAnchor}
            onOpenDrawer={() => setDrawerOpen(true)}
            onCloseDrawer={() => setDrawerOpen(false)}
            onOpenAccountMenu={handleOpenAccountMenu}
            onCloseAccountMenu={() => setAccountMenuAnchor(null)}
            onLogout={handleLogout}
        />
    );
};
