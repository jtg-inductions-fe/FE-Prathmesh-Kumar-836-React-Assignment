import { z } from 'zod';

import { createEmailSchema, createRequiredStringSchema } from '@utils';

import {
    AUTH_VALIDATION_LIMITS,
    AUTH_VALIDATION_MESSAGES,
    USER_ROLES,
} from './auth.constants';

const emailFieldSchema = createEmailSchema(
    AUTH_VALIDATION_MESSAGES.EMAIL_REQUIRED,
    AUTH_VALIDATION_MESSAGES.EMAIL_INVALID,
    {
        value: AUTH_VALIDATION_LIMITS.MAX_EMAIL_LENGTH,
        message: AUTH_VALIDATION_MESSAGES.EMAIL_MAX,
    },
);

const loginPasswordSchema = z
    .string()
    .min(1, AUTH_VALIDATION_MESSAGES.PASSWORD_REQUIRED)
    .max(
        AUTH_VALIDATION_LIMITS.MAX_PASSWORD_LENGTH,
        AUTH_VALIDATION_MESSAGES.PASSWORD_MAX,
    );

const signupPasswordSchema = loginPasswordSchema
    .min(
        AUTH_VALIDATION_LIMITS.MIN_PASSWORD_LENGTH,
        AUTH_VALIDATION_MESSAGES.PASSWORD_MIN,
    )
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
            value: AUTH_VALIDATION_LIMITS.MIN_NAME_LENGTH,
            message: AUTH_VALIDATION_MESSAGES.FIRST_NAME_MIN,
        },
        {
            value: AUTH_VALIDATION_LIMITS.MAX_NAME_LENGTH,
            message: AUTH_VALIDATION_MESSAGES.FIRST_NAME_MAX,
        },
    ),
    lastName: createRequiredStringSchema(
        AUTH_VALIDATION_MESSAGES.LAST_NAME_REQUIRED,
        {
            value: AUTH_VALIDATION_LIMITS.MIN_NAME_LENGTH,
            message: AUTH_VALIDATION_MESSAGES.LAST_NAME_MIN,
        },
        {
            value: AUTH_VALIDATION_LIMITS.MAX_NAME_LENGTH,
            message: AUTH_VALIDATION_MESSAGES.LAST_NAME_MAX,
        },
    ),
    email: emailFieldSchema,
    password: signupPasswordSchema,
});

export type LoginFormValues = z.infer<typeof loginSchema>;
export type SignupFormValues = z.infer<typeof signupSchema>;
