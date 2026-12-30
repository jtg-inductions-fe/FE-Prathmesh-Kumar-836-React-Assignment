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
    REQUEST_ERROR: 'Unable to connect to the server. Please try again.',
} as const;
