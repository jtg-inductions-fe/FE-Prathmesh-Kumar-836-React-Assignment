import type { UserRole } from '@features';

export type HeaderContainerProps = {
    role: UserRole;
    userName: string;
    cartItemCount?: number;
    onLogout?: () => void;
};
