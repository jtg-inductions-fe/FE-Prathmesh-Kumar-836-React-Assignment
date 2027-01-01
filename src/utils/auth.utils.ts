export const normalizeEmail = (email: string): string =>
    email.trim().toLowerCase();

/**
 * Produces a SHA-256 credential digest scoped to the normalized email.
 */
export const hashUserPassword = async (
    email: string,
    password: string,
): Promise<string> => {
    if (typeof globalThis.crypto?.subtle === 'undefined') {
        throw new Error(
            'Web Crypto API is required for secure credential hashing.',
        );
    }

    const encoded = new TextEncoder().encode(
        `${normalizeEmail(email)}:${password}`,
    );
    const digest = await globalThis.crypto.subtle.digest('SHA-256', encoded);

    return Array.from(new Uint8Array(digest), (byte) =>
        byte.toString(16).padStart(2, '0'),
    ).join('');
};

/**
 * Verifies a login password against the stored credential digest for the email.
 */
export const verifyUserPassword = async (
    email: string,
    password: string,
    storedPassword: string,
): Promise<boolean> => {
    const digest = await hashUserPassword(email, password);
    return digest === storedPassword;
};
