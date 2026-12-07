import type { UserRole } from '@routes/routes.types';

export interface AppShellProps {
    role: UserRole;
    userName: string;
    cartItemCount?: number;
    onLogout?: () => void;
}
