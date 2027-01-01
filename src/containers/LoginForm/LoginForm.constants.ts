export const LOGIN_FORM_TEXT = {
    EMAIL_LABEL: 'Email Address',
    PASSWORD_LABEL: 'Password',
    SUBMIT_LABEL: 'Login',
} as const;

export const LOGIN_FORM_MESSAGES = {
    ACCOUNT_NOT_FOUND_FIELD:
        'No account found with this email. Please sign up first.',
    ACCOUNT_NOT_FOUND_TOAST: 'Account not found. Please sign up first.',
    INVALID_PASSWORD_FIELD: 'Incorrect password. Please try again.',
    INVALID_PASSWORD_TOAST: 'Incorrect password. Please try again.',
    SUCCESS: (name: string) => `Welcome back, ${name}!`,
    CRYPTO_UNAVAILABLE:
        'Secure browser context (HTTPS or localhost) is required to sign in.',
    REQUEST_ERROR: 'Unable to connect to the server. Please try again.',
} as const;

export const LOGIN_VALIDATION_LENGTH = {
    EMAIL: {
        MAX: 254,
    },
    PASSWORD: {
        MAX: 64,
    },
} as const;

export const LOGIN_VALIDATION_MESSAGES = {
    EMAIL: {
        REQUIRED: 'Email is required',
        INVALID: 'Enter a valid email address',
        MAX: `Email must be at most ${LOGIN_VALIDATION_LENGTH.EMAIL.MAX} characters`,
    },
    PASSWORD: {
        REQUIRED: 'Password is required',
        MAX: `Password must be at most ${LOGIN_VALIDATION_LENGTH.PASSWORD.MAX} characters`,
    },
} as const;
