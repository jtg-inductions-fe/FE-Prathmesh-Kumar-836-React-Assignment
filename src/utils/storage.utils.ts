/**
 * Runtime type guard for plain object records.
 */
export const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === 'object' && value !== null && !Array.isArray(value);

/**
 * Runtime type guard for finite numbers.
 */
export const isFiniteNumber = (value: unknown): value is number =>
    typeof value === 'number' && Number.isFinite(value);

/**
 * Safely reads, parses, and optionally validates JSON from localStorage with fallback.
 */
export const loadFromStorage = <T>(
    key: string,
    fallback: T,
    isValid?: (value: unknown) => value is T,
): T => {
    try {
        const raw = window.localStorage.getItem(key);
        if (!raw) return fallback;
        const parsed: unknown = JSON.parse(raw);

        if (isValid) {
            return isValid(parsed) ? parsed : fallback;
        }

        if (Array.isArray(fallback) && !Array.isArray(parsed)) {
            return fallback;
        }
        if (isRecord(fallback) && !isRecord(parsed)) {
            return fallback;
        }

        return parsed as T;
    } catch {
        return fallback;
    }
};

/**
 * Safely serializes and writes a value to localStorage.
 */
export const saveToStorage = (key: string, value: unknown): void => {
    try {
        window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
        // Ignore quota/storage access errors in restricted environments
    }
};

/**
 * Safely removes a key from localStorage.
 */
export const removeFromStorage = (key: string): void => {
    try {
        window.localStorage.removeItem(key);
    } catch {
        // Ignore storage access errors
    }
};
