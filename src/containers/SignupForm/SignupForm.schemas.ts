import { z } from 'zod';

import { createEmailSchema, createRequiredStringSchema } from '@utils';

import {
    SIGNUP_VALIDATION_LENGTH,
    SIGNUP_VALIDATION_MESSAGES,
} from './SignupForm.constants';
import { ROLE_VALUES } from '../RoleSelector/RoleSelector.constants';

export const signupSchema = z.object({
    role: z.enum(ROLE_VALUES),
    firstName: createRequiredStringSchema(
        SIGNUP_VALIDATION_MESSAGES.NAME.FIRST.REQUIRED,
        {
            value: SIGNUP_VALIDATION_LENGTH.NAME.MIN,
            message: SIGNUP_VALIDATION_MESSAGES.NAME.FIRST.MIN,
        },
        {
            value: SIGNUP_VALIDATION_LENGTH.NAME.MAX,
            message: SIGNUP_VALIDATION_MESSAGES.NAME.FIRST.MAX,
        },
    ),
    lastName: createRequiredStringSchema(
        SIGNUP_VALIDATION_MESSAGES.NAME.LAST.REQUIRED,
        {
            value: SIGNUP_VALIDATION_LENGTH.NAME.MIN,
            message: SIGNUP_VALIDATION_MESSAGES.NAME.LAST.MIN,
        },
        {
            value: SIGNUP_VALIDATION_LENGTH.NAME.MAX,
            message: SIGNUP_VALIDATION_MESSAGES.NAME.LAST.MAX,
        },
    ),
    email: createEmailSchema(
        SIGNUP_VALIDATION_MESSAGES.EMAIL.REQUIRED,
        SIGNUP_VALIDATION_MESSAGES.EMAIL.INVALID,
        {
            value: SIGNUP_VALIDATION_LENGTH.EMAIL.MAX,
            message: SIGNUP_VALIDATION_MESSAGES.EMAIL.MAX,
        },
    ),
    password: z
        .string()
        .min(1, SIGNUP_VALIDATION_MESSAGES.PASSWORD.REQUIRED)
        .min(
            SIGNUP_VALIDATION_LENGTH.PASSWORD.MIN,
            SIGNUP_VALIDATION_MESSAGES.PASSWORD.MIN,
        )
        .max(
            SIGNUP_VALIDATION_LENGTH.PASSWORD.MAX,
            SIGNUP_VALIDATION_MESSAGES.PASSWORD.MAX,
        )
        .regex(/[A-Z]/, SIGNUP_VALIDATION_MESSAGES.PASSWORD.UPPERCASE)
        .regex(/[a-z]/, SIGNUP_VALIDATION_MESSAGES.PASSWORD.LOWERCASE)
        .regex(/\d/, SIGNUP_VALIDATION_MESSAGES.PASSWORD.NUMBER),
});

export type SignupFormValues = z.infer<typeof signupSchema>;
