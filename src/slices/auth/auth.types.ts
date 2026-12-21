export type UserRole = 'customer' | 'owner';

export interface AuthUser {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    createdAt: string;
}

/** Transient user input carrying credentials (never persisted to storage). */
export interface User extends AuthUser {
    password: string;
}

export interface AuthSliceState {
    users: AuthUser[];
    currentUser: AuthUser | null;
    isAuthenticated: boolean;
}
