export type UserRole = 'customer' | 'owner';

export interface User {
    id: string;
    name: string;
    email: string;
    password: string;
    role: UserRole;
    createdAt: string;
}

export type AuthUser = Omit<User, 'password'>;

export interface AuthSliceState {
    users: User[];
    currentUser: AuthUser | null;
    isAuthenticated: boolean;
}
