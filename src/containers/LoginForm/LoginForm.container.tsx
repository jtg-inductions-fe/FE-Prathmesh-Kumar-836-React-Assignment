import { useEffect, useState } from 'react';

import { Button, Stack } from '@mui/material';

import { FormPasswordField, FormTextField } from '@components';
import { useLoginForm } from '@hooks';

import { LOGIN_FORM_MESSAGES, LOGIN_FORM_TEXT } from './LoginForm.constants';
import type { LoginFormContainerProps } from './LoginForm.types';

/**
 * Connected login form container managing credentials validation, password visibility, and submission.
 */
export const LoginFormContainer = ({
    onSubmittingChange,
}: LoginFormContainerProps) => {
    const [showPassword, setShowPassword] = useState(false);
    const { control, isSubmitting, handleSubmit } =
        useLoginForm(LOGIN_FORM_MESSAGES);

    useEffect(() => {
        onSubmittingChange?.(isSubmitting);

        return () => {
            onSubmittingChange?.(false);
        };
    }, [isSubmitting, onSubmittingChange]);

    return (
        <Stack
            component="form"
            noValidate
            onSubmit={handleSubmit}
            spacing={2.5}
            flex={1}
        >
            <FormTextField
                name="email"
                control={control}
                label={LOGIN_FORM_TEXT.EMAIL_LABEL}
                type="email"
                autoComplete="email"
                disabled={isSubmitting}
                required
                fullWidth
            />

            <FormPasswordField
                name="password"
                control={control}
                label={LOGIN_FORM_TEXT.PASSWORD_LABEL}
                autoComplete="current-password"
                showPassword={showPassword}
                disabled={isSubmitting}
                required
                onTogglePassword={() => setShowPassword((prev) => !prev)}
            />

            <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={isSubmitting}
                fullWidth
            >
                {LOGIN_FORM_TEXT.SUBMIT_LABEL}
            </Button>
        </Stack>
    );
};
