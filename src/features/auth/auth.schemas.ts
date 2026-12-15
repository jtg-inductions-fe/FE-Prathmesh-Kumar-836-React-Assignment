import { z } from 'zod';

import { createEmailSchema, createRequiredStringSchema } from '@utils';

import type { UserRole } from './auth.types';

const MIN_NAME_LENGTH = 2;
const MAX_NAME_LENGTH = 50;
const MAX_EMAIL_LENGTH = 254;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 64;

export const AUTH_VALIDATION_MESSAGES = {
    FIRST_NAME_REQUIRED: 'First name is required',
    FIRST_NAME_MIN: `First name must be at least ${MIN_NAME_LENGTH} characters`,
    FIRST_NAME_MAX: `First name must be at most ${MAX_NAME_LENGTH} characters`,
    LAST_NAME_REQUIRED: 'Last name is required',
    LAST_NAME_MIN: `Last name must be at least ${MIN_NAME_LENGTH} characters`,
    LAST_NAME_MAX: `Last name must be at most ${MAX_NAME_LENGTH} characters`,
    EMAIL_REQUIRED: 'Email is required',
    EMAIL_INVALID: 'Enter a valid email address',
    EMAIL_MAX: `Email must be at most ${MAX_EMAIL_LENGTH} characters`,
    PASSWORD_REQUIRED: 'Password is required',
    PASSWORD_MIN: `Password must be at least ${MIN_PASSWORD_LENGTH} characters`,
    PASSWORD_MAX: `Password must be at most ${MAX_PASSWORD_LENGTH} characters`,
    PASSWORD_UPPERCASE: 'Password must include at least one uppercase letter',
    PASSWORD_LOWERCASE: 'Password must include at least one lowercase letter',
    PASSWORD_NUMBER: 'Password must include at least one number',
} as const;

const USER_ROLES = ['customer', 'owner'] as const satisfies readonly UserRole[];

const emailFieldSchema = createEmailSchema(
    AUTH_VALIDATION_MESSAGES.EMAIL_REQUIRED,
    AUTH_VALIDATION_MESSAGES.EMAIL_INVALID,
    {
        value: MAX_EMAIL_LENGTH,
        message: AUTH_VALIDATION_MESSAGES.EMAIL_MAX,
    },
);

const loginPasswordSchema = z
    .string()
    .min(1, AUTH_VALIDATION_MESSAGES.PASSWORD_REQUIRED)
    .max(MAX_PASSWORD_LENGTH, AUTH_VALIDATION_MESSAGES.PASSWORD_MAX);

const signupPasswordSchema = loginPasswordSchema
    .min(MIN_PASSWORD_LENGTH, AUTH_VALIDATION_MESSAGES.PASSWORD_MIN)
    .regex(/[A-Z]/, AUTH_VALIDATION_MESSAGES.PASSWORD_UPPERCASE)
    .regex(/[a-z]/, AUTH_VALIDATION_MESSAGES.PASSWORD_LOWERCASE)
    .regex(/\d/, AUTH_VALIDATION_MESSAGES.PASSWORD_NUMBER);

export const loginSchema = z.object({
    email: emailFieldSchema,
    password: loginPasswordSchema,
});

export const signupSchema = z.object({
    role: z.enum(USER_ROLES),
    firstName: createRequiredStringSchema(
        AUTH_VALIDATION_MESSAGES.FIRST_NAME_REQUIRED,
        {
            value: MIN_NAME_LENGTH,
            message: AUTH_VALIDATION_MESSAGES.FIRST_NAME_MIN,
        },
        {
            value: MAX_NAME_LENGTH,
            message: AUTH_VALIDATION_MESSAGES.FIRST_NAME_MAX,
        },
    ),
    lastName: createRequiredStringSchema(
        AUTH_VALIDATION_MESSAGES.LAST_NAME_REQUIRED,
        {
            value: MIN_NAME_LENGTH,
            message: AUTH_VALIDATION_MESSAGES.LAST_NAME_MIN,
        },
        {
            value: MAX_NAME_LENGTH,
            message: AUTH_VALIDATION_MESSAGES.LAST_NAME_MAX,
        },
    ),
    email: emailFieldSchema,
    password: signupPasswordSchema,
});

export type LoginFormValues = z.infer<typeof loginSchema>;
export type SignupFormValues = z.infer<typeof signupSchema>;
