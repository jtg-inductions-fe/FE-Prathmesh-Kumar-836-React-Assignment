import { z } from 'zod';

/**
 * Builds a trimmed string schema requiring non-empty text and optional minimum length.
 */
export const createRequiredStringSchema = (
    requiredMessage: string,
    minLength?: { value: number; message: string },
) => {
    const base = z.string().trim().min(1, requiredMessage);

    return minLength ? base.min(minLength.value, minLength.message) : base;
};

/**
 * Builds a trimmed email schema with distinct required and format error messages.
 */
export const createEmailSchema = (
    requiredMessage: string,
    invalidMessage: string,
) => z.string().trim().min(1, requiredMessage).pipe(z.email(invalidMessage));
