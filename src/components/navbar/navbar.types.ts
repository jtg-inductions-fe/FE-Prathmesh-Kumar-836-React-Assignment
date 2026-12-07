import type { UserRole } from '@routes/routes.types';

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
