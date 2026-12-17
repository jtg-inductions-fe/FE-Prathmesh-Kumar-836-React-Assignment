import type { UserRole } from '@features';

export type AuthSession = {
    isAuthenticated: boolean;
    role: UserRole;
    userName: string;
};
