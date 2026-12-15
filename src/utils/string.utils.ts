/**
 * Extracts the first whitespace-separated word from a string, or returns an empty string.
 */
export const getFirstWord = (value: string): string =>
    value.trim().split(/\s+/)[0] ?? '';
