import type { MouseEvent } from 'react';

export interface NavItem {
    label: string;
    path: string;
}

export interface NavbarProps {
    isOwner: boolean;
    roleLabel: string;
    userName: string;
    userInitial: string;
    cartItemCount: number;
    navItems: NavItem[];
    brandPath: string;
    drawerOpen: boolean;
    accountMenuAnchor: HTMLElement | null;
    onOpenDrawer: () => void;
    onCloseDrawer: () => void;
    onNavigate: (path: string) => void;
    onCartClick: () => void;
    onOpenAccountMenu: (event: MouseEvent<HTMLElement>) => void;
    onCloseAccountMenu: () => void;
    onLogout: () => void;
}
