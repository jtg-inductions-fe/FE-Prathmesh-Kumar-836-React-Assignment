import type { MouseEvent } from 'react';

import type { UserRole } from '@features';
export type HeaderItem = {
    label: string;
    path: string;
};

export type HeaderText = {
    brandName: string;
    logout: string;
    aria: {
        primaryNavigation: string;
        openMenu: string;
        cart: string;
        accountMenu: string;
    };
};

export type HeaderProps = {
    text: HeaderText;
    isOwner: boolean;
    roleLabel: string;
    userName: string;
    userInitial: string;
    cartItemCount: number;
    navItems: HeaderItem[];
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

export type HeaderContainerProps = {
    role: UserRole;
    userName: string;
    cartItemCount?: number;
    onLogout?: () => void;
};
