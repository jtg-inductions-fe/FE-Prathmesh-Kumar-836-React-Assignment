import type { useLazyGetUsersByEmailQuery } from '@services';
import type { AuthUser, User } from '@slices';

type GetUsersByEmailTrigger = ReturnType<typeof useLazyGetUsersByEmailQuery>[0];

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

/**
 * Queries users by normalized email and returns an exact case-insensitive match if found.
 */
export const findUserByEmail = async (
    triggerGetUsersByEmail: GetUsersByEmailTrigger,
    email: string,
): Promise<User | undefined> => {
    const normalizedEmail = normalizeEmail(email);
    const matchingUsers = await triggerGetUsersByEmail(
        normalizedEmail,
        false,
    ).unwrap();

    return matchingUsers.find(
        (user) => normalizeEmail(user.email) === normalizedEmail,
    );
};
