import { z } from 'zod';

/**
 * Builds a trimmed string schema requiring non-empty text and optional min/max lengths.
 */
export const createRequiredStringSchema = (
    requiredMessage: string,
    minLength?: { value: number; message: string },
    maxLength?: { value: number; message: string },
) => {
    let schema = z.string().trim().min(1, requiredMessage);

    if (minLength) {
        schema = schema.min(minLength.value, minLength.message);
    }

    if (maxLength) {
        schema = schema.max(maxLength.value, maxLength.message);
    }

    return schema;
};

/**
 * Builds a trimmed email schema with required, optional max length, and format error messages.
 */
export const createEmailSchema = (
    requiredMessage: string,
    invalidMessage: string,
    maxLength?: { value: number; message: string },
) => {
    let schema = z.string().trim().min(1, requiredMessage);

    if (maxLength) {
        schema = schema.max(maxLength.value, maxLength.message);
    }

    return schema.pipe(z.email(invalidMessage));
};

/**
 * Builds a password schema requiring non-empty text, max length, and optional strength rules.
 */
export const createPasswordSchema = (
    requiredMessage: string,
    maxLength: { value: number; message: string },
    strength?: {
        minLength: { value: number; message: string };
        uppercaseMessage: string;
        lowercaseMessage: string;
        numberMessage: string;
    },
) => {
    let schema = z
        .string()
        .min(1, requiredMessage)
        .max(maxLength.value, maxLength.message);

    if (strength) {
        schema = schema
            .min(strength.minLength.value, strength.minLength.message)
            .regex(/[A-Z]/, strength.uppercaseMessage)
            .regex(/[a-z]/, strength.lowercaseMessage)
            .regex(/\d/, strength.numberMessage);
    }

    return schema;
};
