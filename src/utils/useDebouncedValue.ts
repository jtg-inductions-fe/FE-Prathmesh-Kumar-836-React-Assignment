import { useEffect, useState } from 'react';

/**
 * Returns a debounced copy of `value` after `delayMs` milliseconds without updates.
 */
export const useDebouncedValue = <T>(value: T, delayMs: number): T => {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const timerId = window.setTimeout(() => {
            setDebouncedValue(value);
        }, delayMs);

        return () => {
            window.clearTimeout(timerId);
        };
    }, [value, delayMs]);

    return debouncedValue;
};
