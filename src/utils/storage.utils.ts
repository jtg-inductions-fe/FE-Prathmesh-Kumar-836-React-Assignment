/**
 * Safely reads and parses JSON from localStorage with fallback.
 */
export const loadFromStorage = <T>(key: string, fallback: T): T => {
    try {
        const raw = window.localStorage.getItem(key);
        if (!raw) return fallback;

        return JSON.parse(raw) as T;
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
