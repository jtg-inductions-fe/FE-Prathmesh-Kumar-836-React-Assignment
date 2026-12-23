export type UserRole = 'customer' | 'owner';

export type AuthUser = {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    createdAt: string;
};

/** Transient user input carrying credentials (never persisted to storage). */
export type User = AuthUser & {
    password: string;
};

export type AuthSliceState = {
    users: AuthUser[];
    currentUser: AuthUser | null;
    isAuthenticated: boolean;
};
