export type UserRole = 'customer' | 'owner';

export interface AuthSession {
    isAuthenticated: boolean;
    role: UserRole;
    userName: string;
}
