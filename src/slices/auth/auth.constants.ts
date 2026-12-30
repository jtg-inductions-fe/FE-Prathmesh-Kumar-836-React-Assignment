import type { UserRole } from './auth.types';

export const AUTH_VALIDATION_LIMITS = {
    MIN_NAME_LENGTH: 2,
    MAX_NAME_LENGTH: 50,
    MAX_EMAIL_LENGTH: 254,
    MIN_PASSWORD_LENGTH: 8,
    MAX_PASSWORD_LENGTH: 64,
} as const;

export const AUTH_VALIDATION_MESSAGES = {
    FIRST_NAME_REQUIRED: 'First name is required',
    FIRST_NAME_MIN: `First name must be at least ${AUTH_VALIDATION_LIMITS.MIN_NAME_LENGTH} characters`,
    FIRST_NAME_MAX: `First name must be at most ${AUTH_VALIDATION_LIMITS.MAX_NAME_LENGTH} characters`,
    LAST_NAME_REQUIRED: 'Last name is required',
    LAST_NAME_MIN: `Last name must be at least ${AUTH_VALIDATION_LIMITS.MIN_NAME_LENGTH} characters`,
    LAST_NAME_MAX: `Last name must be at most ${AUTH_VALIDATION_LIMITS.MAX_NAME_LENGTH} characters`,
    EMAIL_REQUIRED: 'Email is required',
    EMAIL_INVALID: 'Enter a valid email address',
    EMAIL_MAX: `Email must be at most ${AUTH_VALIDATION_LIMITS.MAX_EMAIL_LENGTH} characters`,
    PASSWORD_REQUIRED: 'Password is required',
    PASSWORD_MIN: `Password must be at least ${AUTH_VALIDATION_LIMITS.MIN_PASSWORD_LENGTH} characters`,
    PASSWORD_MAX: `Password must be at most ${AUTH_VALIDATION_LIMITS.MAX_PASSWORD_LENGTH} characters`,
    PASSWORD_UPPERCASE: 'Password must include at least one uppercase letter',
    PASSWORD_LOWERCASE: 'Password must include at least one lowercase letter',
    PASSWORD_NUMBER: 'Password must include at least one number',
} as const;

export const USER_ROLES = [
    'customer',
    'owner',
] as const satisfies readonly UserRole[];
