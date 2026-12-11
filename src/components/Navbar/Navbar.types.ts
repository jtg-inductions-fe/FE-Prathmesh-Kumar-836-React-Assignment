import type { MouseEvent } from 'react';

import type { UserRole } from '@models';
export type NavItem = {
    label: string;
    path: string;
};

export type NavbarText = {
    brandName: string;
    logout: string;
    aria: {
        primaryNavigation: string;
        openMenu: string;
        cart: string;
        accountMenu: string;
    };
};

export type NavbarProps = {
    text: NavbarText;
    isOwner: boolean;
    roleLabel: string;
    userName: string;
    userInitial: string;
    cartItemCount: number;
    navItems: NavItem[];
    brandPath: string;
    isDrawerOpen: boolean;
    accountMenuAnchor: HTMLElement | null;
    onOpenDrawer: () => void;
    onCloseDrawer: () => void;
    onNavigate: (path: string) => void;
    onCartClick: () => void;
    onOpenAccountMenu: (event: MouseEvent<HTMLElement>) => void;
    onCloseAccountMenu: () => void;
    onLogout: () => void;
};

export type NavbarContainerProps = {
    role: UserRole;
    userName: string;
    cartItemCount?: number;
    onLogout?: () => void;
};
