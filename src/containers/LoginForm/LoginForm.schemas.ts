import { z } from 'zod';

import { createEmailSchema } from '@utils';

import {
    LOGIN_VALIDATION_LENGTH,
    LOGIN_VALIDATION_MESSAGES,
} from './LoginForm.constants';

export const loginSchema = z.object({
    email: createEmailSchema(
        LOGIN_VALIDATION_MESSAGES.EMAIL.REQUIRED,
        LOGIN_VALIDATION_MESSAGES.EMAIL.INVALID,
        {
            value: LOGIN_VALIDATION_LENGTH.EMAIL.MAX,
            message: LOGIN_VALIDATION_MESSAGES.EMAIL.MAX,
        },
    ),
    password: z
        .string()
        .min(1, LOGIN_VALIDATION_MESSAGES.PASSWORD.REQUIRED)
        .max(
            LOGIN_VALIDATION_LENGTH.PASSWORD.MAX,
            LOGIN_VALIDATION_MESSAGES.PASSWORD.MAX,
        ),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
