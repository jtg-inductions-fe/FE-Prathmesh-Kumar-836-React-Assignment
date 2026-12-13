import { STORAGE_KEYS } from '@constants';
import { isRecord, loadFromStorage, saveToStorage } from '@utils';

type CredentialDigestMap = Record<string, string>;

const sessionFallbackCredentials = new Map<string, string>();

const isValidCredentialDigestMap = (
    value: unknown,
): value is CredentialDigestMap =>
    isRecord(value) &&
    Object.values(value).every((entry) => typeof entry === 'string');

const normalizeEmail = (email: string): string => email.trim().toLowerCase();

const hashPassword = async (
    email: string,
    password: string,
): Promise<string | null> => {
    if (typeof globalThis.crypto?.subtle === 'undefined') {
        return null;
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
 * Stores a SHA-256 credential digest outside AuthSliceState so login can verify passwords without persisting plaintext.
 */
export const saveUserCredential = async (
    email: string,
    password: string,
): Promise<void> => {
    const normalizedEmail = normalizeEmail(email);
    const digest = await hashPassword(normalizedEmail, password);

    if (!digest) {
        sessionFallbackCredentials.set(normalizedEmail, password);
        return;
    }

    const existing = loadFromStorage<CredentialDigestMap>(
        STORAGE_KEYS.AUTH_CREDENTIALS,
        {},
        isValidCredentialDigestMap,
    );

    saveToStorage(STORAGE_KEYS.AUTH_CREDENTIALS, {
        ...existing,
        [normalizedEmail]: digest,
    });
};

/**
 * Verifies login password against the stored SHA-256 credential digest for the email.
 */
export const verifyUserCredential = async (
    email: string,
    password: string,
): Promise<boolean> => {
    const normalizedEmail = normalizeEmail(email);
    const digest = await hashPassword(normalizedEmail, password);

    if (!digest) {
        return sessionFallbackCredentials.get(normalizedEmail) === password;
    }

    const existing = loadFromStorage<CredentialDigestMap>(
        STORAGE_KEYS.AUTH_CREDENTIALS,
        {},
        isValidCredentialDigestMap,
    );

    return (
        Object.prototype.hasOwnProperty.call(existing, normalizedEmail) &&
        existing[normalizedEmail] === digest
    );
};
