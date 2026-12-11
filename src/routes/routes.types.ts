import type { UserRole } from '@models';

export type { UserRole };

export interface AuthSession {
    isAuthenticated: boolean;
    role: UserRole;
    userName: string;
}
