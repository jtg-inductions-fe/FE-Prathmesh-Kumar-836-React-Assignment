import type { AuthUser, User } from './auth.types';

export const normalizeEmail = (email: string): string =>
    email.trim().toLowerCase();

export const toAuthUser = ({
    id,
    name,
    email,
    role,
    createdAt,
}: User): AuthUser => ({
    id,
    name,
    email,
    role,
    createdAt,
});

export const findUserByEmail = (
    users: User[],
    email: string,
): User | undefined => {
    const normalizedEmail = normalizeEmail(email);
    return users.find((user) => normalizeEmail(user.email) === normalizedEmail);
};
