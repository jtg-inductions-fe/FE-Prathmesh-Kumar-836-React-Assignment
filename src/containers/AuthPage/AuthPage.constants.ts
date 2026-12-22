export const AUTH_MESSAGES = {
    LOGIN: {
        ACCOUNT_NOT_FOUND_FIELD:
            'No account found with this email. Please sign up first.',
        ACCOUNT_NOT_FOUND_TOAST: 'Account not found. Please sign up first.',
        INVALID_PASSWORD_FIELD: 'Incorrect password. Please try again.',
        INVALID_PASSWORD_TOAST: 'Incorrect password. Please try again.',
        SUCCESS: (name: string) => `Welcome back, ${name}!`,
    },
    SIGNUP: {
        EMAIL_EXISTS_FIELD: 'An account with this email already exists',
        EMAIL_EXISTS_TOAST: 'Email is already registered. Try logging in.',
        SUCCESS: (name: string) => `Account created! Welcome, ${name}.`,
    },
    REQUEST_ERROR: 'Unable to connect to the server. Please try again.',
} as const;
