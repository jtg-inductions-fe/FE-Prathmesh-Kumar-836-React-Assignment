import type { UserRole } from '@routes';

export type AppShellProps = {
    role: UserRole;
    userName: string;
    cartItemCount?: number;
    onLogout?: () => void;
};
