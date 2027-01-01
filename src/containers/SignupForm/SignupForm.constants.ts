import type { UserRole } from '@slices';

export const SIGNUP_FORM_TEXT = {
    FIRST_NAME_LABEL: 'First Name',
    LAST_NAME_LABEL: 'Last Name',
    EMAIL_LABEL: 'Email Address',
    PASSWORD_LABEL: 'Password',
    SUBMIT_LABEL: 'Create Account',
} as const;

export const SIGNUP_FORM_MESSAGES = {
    EMAIL_EXISTS_FIELD: 'An account with this email already exists',
    EMAIL_EXISTS_TOAST: 'Email is already registered. Try logging in.',
    SUCCESS: (name: string) => `Account created! Welcome, ${name}.`,
    CRYPTO_UNAVAILABLE:
        'Secure browser context (HTTPS or localhost) is required to create an account.',
    REQUEST_ERROR: 'Unable to connect to the server. Please try again.',
} as const;

export const SIGNUP_VALIDATION_LENGTH = {
    NAME: {
        MIN: 2,
        MAX: 50,
    },
    EMAIL: {
        MAX: 254,
    },
    PASSWORD: {
        MIN: 8,
        MAX: 64,
    },
} as const;

export const SIGNUP_VALIDATION_MESSAGES = {
    NAME: {
        FIRST: {
            REQUIRED: 'First name is required',
            MIN: `First name must be at least ${SIGNUP_VALIDATION_LENGTH.NAME.MIN} characters`,
            MAX: `First name must be at most ${SIGNUP_VALIDATION_LENGTH.NAME.MAX} characters`,
        },
        LAST: {
            REQUIRED: 'Last name is required',
            MIN: `Last name must be at least ${SIGNUP_VALIDATION_LENGTH.NAME.MIN} characters`,
            MAX: `Last name must be at most ${SIGNUP_VALIDATION_LENGTH.NAME.MAX} characters`,
        },
    },
    EMAIL: {
        REQUIRED: 'Email is required',
        INVALID: 'Enter a valid email address',
        MAX: `Email must be at most ${SIGNUP_VALIDATION_LENGTH.EMAIL.MAX} characters`,
    },
    PASSWORD: {
        REQUIRED: 'Password is required',
        MIN: `Password must be at least ${SIGNUP_VALIDATION_LENGTH.PASSWORD.MIN} characters`,
        MAX: `Password must be at most ${SIGNUP_VALIDATION_LENGTH.PASSWORD.MAX} characters`,
        UPPERCASE: 'Password must include at least one uppercase letter',
        LOWERCASE: 'Password must include at least one lowercase letter',
        NUMBER: 'Password must include at least one number',
    },
} as const;

export const SIGNUP_USER_ROLES = [
    'customer',
    'owner',
] as const satisfies readonly UserRole[];
