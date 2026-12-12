import type { UserRole } from '@features';

export type { UserRole };

export interface AuthSession {
    isAuthenticated: boolean;
    role: UserRole;
    userName: string;
}
