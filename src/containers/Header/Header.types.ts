import type { UserRole } from '@features';

export type HeaderContainerProps = {
    isAuthenticated?: boolean;
    role?: UserRole;
    userName?: string;
    cartItemCount?: number;
    onLogout?: () => void;
};
