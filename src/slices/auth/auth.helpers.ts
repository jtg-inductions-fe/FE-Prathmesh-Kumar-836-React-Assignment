import { normalizeEmail } from '@utils';

import type { AuthUser, User } from './auth.types';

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
