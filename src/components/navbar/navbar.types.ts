import type { UserRole } from '@models';

export interface NavItem {
    label: string;
    path: string;
}

export interface NavbarProps {
    role: UserRole;
    userName: string;
    cartItemCount?: number;
    onLogout?: () => void;
}
